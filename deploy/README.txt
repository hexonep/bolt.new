1. Upload frontend/dist contents to web root.
2. Place deploy/.htaccess into web root.
3. Install WordPress in /wordpress or existing site.
4. Copy wordpress-plugin/wp-content/plugins/platform-core into wp-content/plugins.
5. Activate platform-core plugin.
6. Ensure WordPress REST API is enabled.
7. Set site mode and preset via wp option or API.
8. Confirm /wp-json/os/v1/site-config responds.
9. Verify /panel route loads in SPA.
10. Configure integrations in panel and confirm status updates.
11. Run npm run build and npm run prerender before deploy.
12. Clear server cache after deploy.
