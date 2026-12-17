# Semnarea APK-ului (cheia rămâne doar în GitHub Secrets)

Cheia de semnare **nu se pune niciodată în repo**. Workflow-ul o citește din GitHub Secrets, o decodează într-un folder temporar al runner-ului și semnează APK-ul. O singură dată, pe calculatorul tău:

## 1. Creează cheia (o singură dată, păstreaz-o în siguranță)
Ai nevoie de Java (keytool vine cu orice JDK, de ex. Android Studio):

```bash
keytool -genkeypair -v -keystore vvenglish.jks -alias vvenglish \
  -keyalg RSA -keysize 2048 -validity 10000
```
Alege o parolă puternică (o folosești la pasul 3). Păstrează `vvenglish.jks` + parola într-un loc sigur (manager de parole): fără ele nu mai poți publica actualizări peste aplicația instalată.

## 2. Transformă cheia în text (base64)
- Linux: `base64 -w0 vvenglish.jks > vvenglish.b64`
- macOS: `base64 -i vvenglish.jks -o vvenglish.b64`
- Windows (PowerShell): `[Convert]::ToBase64String([IO.File]::ReadAllBytes("vvenglish.jks")) > vvenglish.b64`

## 3. Adaugă secretele în GitHub
Repo `english-app` → **Settings → Secrets and variables → Actions → New repository secret**:

| Nume | Valoare |
|---|---|
| `KEYSTORE_BASE64` | tot conținutul fișierului `vvenglish.b64` |
| `KEYSTORE_PASSWORD` | parola de la pasul 1 |
| `KEY_ALIAS` | (opțional) aliasul, implicit `vvenglish` |
| `KEY_PASSWORD` | (opțional) doar dacă cheia are altă parolă decât keystore-ul |

Apoi șterge `vvenglish.b64` de pe disc.

## 4. Build
**Actions → Build APK → Run workflow** (sau un commit pe main cu `[release]` în mesaj, sau un tag `v1.0.x`). APK-ul semnat apare în **Releases**.
