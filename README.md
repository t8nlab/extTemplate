# ext-template

Professional TitanPL extension template.

## Testing Your Extension

1.  **Link your package**:
    ```bash
    npm link
    ```

2.  **Test inside a Titan server**:
    Create a test project and run:
    ```bash
    npm link ext-template
    ```

3.  **Use it**:
    ```javascript
    import "@titanpl/node/globals";
    import bcrypt from "bcryptjs";
    import Extension from "ext-template";

    const demo = new Extension();
    console.log(demo.hash("hello"));
    ```

## Development

- **Native Functions**: Import from `@titanpl/native`.
- **Node Modules**: Import from `@titanpl/node/globals` before use.

Read documentation: [TitanPL Docs](https://titanpl.vercel.app/docs)
