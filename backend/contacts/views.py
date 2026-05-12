import json
import re

from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.core import signing
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

from .models import ContactSubmission

_ADMIN_TOKEN_SALT = "achieve-japan-admin-panel"
_ADMIN_TOKEN_MAX_AGE = 14 * 24 * 60 * 60  # 14 days

ALLOWED_GOALS = {"jlpt", "ssw", "student", "ielts", "other"}


@csrf_exempt
@require_http_methods(["POST", "OPTIONS"])
def contact_submit(request):
    if request.method == "OPTIONS":
        return JsonResponse({})

    try:
        body = json.loads(request.body.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"ok": False, "detail": "Invalid JSON"}, status=400)

    name = (body.get("name") or "").strip()
    email = (body.get("email") or "").strip()
    phone = (body.get("phone") or "").strip()
    goal = (body.get("goal") or "").strip()
    message = (body.get("message") or "").strip()

    if not name or not email or not phone or not goal:
        return JsonResponse(
            {"ok": False, "detail": "name, email, phone, and goal are required"},
            status=400,
        )

    if goal not in ALLOWED_GOALS:
        return JsonResponse({"ok": False, "detail": "Invalid goal"}, status=400)

    ContactSubmission.objects.create(
        name=name,
        email=email,
        phone=phone,
        goal=goal,
        message=message,
    )
    return JsonResponse({"ok": True})


def _parse_bearer(request) -> str | None:
    h = request.headers.get("Authorization") or ""
    m = re.match(r"^\s*Bearer\s+(\S+)\s*$", h, re.I)
    return m.group(1) if m else None


def _user_from_admin_token(request) -> User | None:
    raw = _parse_bearer(request)
    if not raw:
        return None
    try:
        uid = signing.loads(
            raw, salt=_ADMIN_TOKEN_SALT, max_age=_ADMIN_TOKEN_MAX_AGE
        )
    except signing.BadSignature:
        return None
    if not isinstance(uid, int):
        return None
    try:
        user = User.objects.get(pk=uid)
    except User.DoesNotExist:
        return None
    if not user.is_active or not user.is_staff:
        return None
    return user


@csrf_exempt
@require_http_methods(["POST", "OPTIONS"])
def admin_login(request):
    if request.method == "OPTIONS":
        return JsonResponse({})
    try:
        body = json.loads(request.body.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"ok": False, "detail": "Invalid JSON"}, status=400)

    username = (body.get("username") or "").strip()
    password = body.get("password") or ""
    user = authenticate(request, username=username, password=password)
    if user is None or not user.is_active or not user.is_staff:
        return JsonResponse(
            {"ok": False, "detail": "Invalid username or password"},
            status=401,
        )
    token = signing.dumps(user.pk, salt=_ADMIN_TOKEN_SALT)
    return JsonResponse({"ok": True, "token": token})


@require_http_methods(["GET", "OPTIONS"])
def contact_list(request):
    if request.method == "OPTIONS":
        return JsonResponse({})
    user = _user_from_admin_token(request)
    if user is None:
        return JsonResponse(
            {"ok": False, "detail": "Sign in with a staff account to view submissions"},
            status=401,
        )
    rows = [
        {
            "id": s.id,
            "name": s.name,
            "email": s.email,
            "phone": s.phone,
            "goal": s.goal,
            "message": s.message,
            "created_at": s.created_at.isoformat(),
        }
        for s in ContactSubmission.objects.all()[:500]
    ]
    return JsonResponse({"ok": True, "results": rows})
