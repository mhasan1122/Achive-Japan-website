type JsonLdProps = {
  schemas: Record<string, unknown>[];
};

export default function JsonLd({ schemas }: JsonLdProps) {
  return (
    <>
      {schemas.map((schema, index) => {
        const key =
          typeof schema["@id"] === "string"
            ? schema["@id"]
            : `${String(schema["@type"])}-${index}`;
        return (
          <script
            key={key}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        );
      })}
    </>
  );
}
