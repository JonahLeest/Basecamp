# BASECAMP — The climbing community

An independent, underground climbing community frontend built as a static website.

## Run locally
Open `index.html` in a browser, or serve this folder with any static file server.

## Sections
- **Home** — community noticeboard, recent posts, trending discussions and upcoming sessions.
- **Boulder Board** — searchable posts with category, grade, location and status filters.
- **Tents** — climbing partner and group listings with style, location and availability filters.
- **Profile** — editable local climber profile, activity and mock stats.
- **Share a Problem** — publish a post with category, title, description, location, grade and optional image.

## Frontend interactions
- Client-side section navigation with hash URLs.
- Create posts and partner listings.
- Like/appreciate posts.
- Open post details, add comments and mark problems solved/reopen them.
- Filter and search the board and Tents.
- Edit the local profile.
- Optional image upload and preview, stored as a browser data URL.
- Demo data persists in browser localStorage.

## Technical notes
- Static HTML, CSS and vanilla JavaScript.
- No backend, database, authentication or external API calls.
- Designed for static hosting such as GitHub Pages.
- Google Fonts and Unsplash images are loaded remotely; the site itself has no runtime API dependency.
- Demo content is local to the browser/device and is not shared with other visitors.

## Official colour palette
- Forest Green — `#28382D`
- Moss Green — `#526747`
- Earth Brown — `#29251F`
- Burnt Orange — `#C46A32`
- Vintage Canvas — `#E9E1D0`
