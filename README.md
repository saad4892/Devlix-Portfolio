# Devlix

## Local

```bash
npm install
cp .env.example .env
npm run dev
```

## Publish

```bash
npm run build
```

Ye `publish/` folder banata hai (sirf wo files jo server pe jani hain).

1. FTP: `publish/` ki **saari** cheezen app root pe upload karo  
2. Server pe `.env` rakho  
3. `bash server-update.sh` (install + Linux build + restart)
