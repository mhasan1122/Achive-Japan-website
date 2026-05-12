from django.urls import path

from . import views

urlpatterns = [
    path("contact/", views.contact_submit, name="contact_submit"),
    path("contact/admin/login/", views.admin_login, name="admin_login"),
    path(
        "contact/submissions/",
        views.contact_list,
        name="contact_list",
    ),
]
