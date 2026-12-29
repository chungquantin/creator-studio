# Scheduling through Buffer

Load the Buffer tools with ToolSearch: `buffer create_post list_posts upload_client_file get_account get_channel`.

| | ID |
|---|---|
| Organization | `5e7c505871493305963fd394` |
| Threads @chunggtin | `6b312b6dff36e1dda2fcd8f0` |
| TikTok @tn.quan.chung | `6b312d36ff36e1dda2fcf4cc` |

Times are Asia/Saigon (`+07:00`). If an ID stops working, find it again with `get_account` and `list_channels`.

## Free slots

The limit (`get_account` → `limits.scheduledPosts`, 10 on the Free plan) is **per channel**. Count one channel only.

Call `list_posts` once per status, with that channel's ID: `["scheduled"]`, `["needs_approval"]`, `["sending"]`. Several statuses in one call come back as an empty list even when the queue is full. Free = limit minus the three counts. If the total is 0, list the channel once more with no status filter; a scheduled post there means the count is wrong, so stop and say so.

`get_channel` shows whether the channel is connected, whether its queue is paused, and its posting times.

## Permission

Scheduling publishes to a public account. Schedule when the user's request says to (schedule, fill the slots, post). Otherwise show the finished work and ask once. Permission covers new posts on the channel being worked on. Editing, moving or deleting an existing post, posting immediately, or buying a plan or credits needs its own yes.

## Posting

Upload with `upload_client_file` (absolute path, 100 MB at most), then `create_post`. If `create_post` fails or times out, run `list_posts` before trying again, so nothing goes out twice.

Done when `list_posts` shows every new post with the right time.
