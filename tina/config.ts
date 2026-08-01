import { defineConfig } from "tinacms";

const branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.HEAD || "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      publicFolder: "public",
      mediaRoot: "uploads",
      static: false,
    },
    accept: ["image/*"],
  },
  schema: {
    collections: [
      {
        name: "post",
        label: "Articles",
        path: "content/posts",
        format: "mdx",
        ui: {
          filename: {
            readonly: false,
            slugify: (values) =>
              String(values.title || "article")
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
          },
        },
        fields: [
          { type: "string", name: "title", label: "Title", isTitle: true, required: true },
          { type: "string", name: "description", label: "Description", ui: { component: "textarea" }, required: true },
          { type: "datetime", name: "date", label: "Published date", required: true },
          { type: "datetime", name: "updated", label: "Updated date" },
          { type: "string", name: "category", label: "Category", required: true },
          { type: "string", name: "tags", label: "Tags", list: true },
          { type: "image", name: "image", label: "Social/hero image" },
          { type: "boolean", name: "draft", label: "Draft", required: true },
          {
            type: "rich-text",
            name: "body",
            label: "Article body",
            isBody: true,
            templates: [
              {
                name: "Tip",
                label: "Tip",
                fields: [
                  { type: "rich-text", name: "children", label: "Content", required: true },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
});
