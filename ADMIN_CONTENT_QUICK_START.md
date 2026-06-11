# Admin Content Page - Quick Start Guide

## Accessing the Page

1. Log in as an admin user
2. Navigate to `/admin/content`

## Main Features at a Glance

### 📊 Dashboard Statistics
- View total content count
- See published vs draft content
- Check total views across all content

### 🔍 Search & Filter
- **Search Bar**: Type title or director name for instant filtering
- **Status Filter**: Show All, Published, Draft, Archived, or Coming Soon
- **Sort Options**: Newest First, Most Views, or Title A-Z

### ➕ Add New Content
1. Click **"Add Content"** button (top right)
2. Fill in the form:
   - Title (required)
   - Description (required)
   - Poster URL (required)
   - Director (required)
   - Duration in minutes (required)
   - Release Date (required)
   - Optional: Banner URL, Trailer URL, Language, Cast
3. Click **"Save Content"**
4. Success message appears

### ✏️ Edit Content
1. Click the **pencil icon** next to any content
2. Update the fields you want to change
3. Click **"Save Content"**
4. Changes are saved immediately

### 👁️ Publish/Unpublish
1. Click the **eye icon** next to content
2. Published content shows green eye ✓
3. Draft content shows crossed-out eye ✗
4. Status updates instantly

### 🗑️ Delete Content
1. Click the **trash icon** next to content
2. Confirm deletion in the popup
3. Content is permanently removed

## Form Validation

The form will show errors if:
- ❌ Title is empty
- ❌ Description is empty
- ❌ Poster URL is empty
- ❌ Director is empty
- ❌ Duration is 0 or negative
- ❌ Release Date is not selected

## Status Meanings

| Status | Color | Meaning |
|--------|-------|---------|
| Published | 🟢 Green | Visible to users |
| Draft | 🟡 Yellow | Not visible to users |
| Archived | 🟠 Orange | Old/inactive content |
| Coming Soon | 🔵 Blue | Upcoming release |

## Tips & Tricks

1. **Bulk Search**: Search works across title and director names
2. **Quick Filter**: Use status filter to focus on specific content types
3. **Sorting**: Change sort order to find most popular content
4. **Refresh**: Click refresh button to reload latest data
5. **Mobile Friendly**: All features work on mobile devices

## Common Tasks

### Create a New Movie
```
1. Click "Add Content"
2. Enter: Title, Description, Poster URL, Director, Duration, Release Date
3. Click "Save Content"
```

### Publish a Draft Movie
```
1. Find the movie in the table
2. Click the eye-off icon
3. Icon changes to eye (green) - now published
```

### Update Movie Information
```
1. Click pencil icon next to movie
2. Update any field
3. Click "Save Content"
```

### Remove a Movie
```
1. Click trash icon next to movie
2. Confirm in the popup
3. Movie is deleted
```

## Supported Languages

- English
- Spanish
- French
- German
- Italian
- Portuguese
- Russian
- Japanese
- Chinese
- Hindi

## Troubleshooting

### "Could not load content" Error
- Check if backend server is running
- Click "Refresh" button to retry

### Form Won't Submit
- Check all required fields are filled (marked with *)
- Ensure Duration is greater than 0
- Verify URLs are valid

### Changes Not Appearing
- Click "Refresh" button to reload
- Check your internet connection
- Try again in a few seconds

## Keyboard Shortcuts

- `Escape`: Close any open modal
- `Tab`: Navigate through form fields
- `Enter`: Submit form (when focused on submit button)

## Performance Tips

1. Use search to narrow down results
2. Filter by status to reduce table size
3. Sort by views to find popular content
4. Refresh only when needed

## Data Fields Explained

| Field | Required | Description |
|-------|----------|-------------|
| Title | Yes | Movie/series name |
| Description | Yes | Plot summary |
| Poster URL | Yes | Cover image URL |
| Banner URL | No | Large header image URL |
| Director | Yes | Director name |
| Duration | Yes | Length in minutes |
| Release Date | Yes | Publication date |
| Language | No | Primary language (default: English) |
| Trailer URL | No | Trailer video URL |
| Cast | No | Actor names (comma-separated) |

## Support

For issues or questions:
1. Check the full documentation: `ADMIN_CONTENT_PAGE.md`
2. Verify backend is running
3. Check browser console for errors
4. Ensure you have admin privileges

---

**Last Updated**: 2026-06-11
**Version**: 1.0
