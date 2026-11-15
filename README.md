# Protopulse-Technologies
Parent company for Payme## Admin (hidden)
The admin is not at `/admin`. It opens only at `/<ADMIN_PATH>` (set `ADMIN_PATH` to a private random word). `/admin` returns the normal 404 page, is not linked anywhere, is not in `robots.txt` or the sitemap, and sends a noindex header.
`ADMIN_PASSWORD` must be at least 12 characters. After 5 wrong attempts a visitor is locked out for 15 minutes.
There are two sections: Products and stock (add, edit, stock quantity, +/- buttons, feature, delete) and Academy courses (courses, lessons, video links, free previews).
