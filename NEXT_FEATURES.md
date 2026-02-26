# HASHPO - Next 3 Features Implementation Plan

## 📋 Overview

Three major features to implement after v1.0 launch:

1. **Creator Onboarding Flow** (4 hours)
2. **Social Features** (4 hours)
3. **Analytics Dashboard** (4 hours)

---

## 🎬 Feature 1: Creator Onboarding Flow (4h)

### Purpose
Guide new creators through their first video upload and token launch in 5 simple steps.

### Components to Build

#### 1.1 Onboarding Wizard (`/onboarding`)
- **Step 1: Welcome** - Explain benefits, show success stories
- **Step 2: Video Upload** - Upload video to Bunny.net, get preview
- **Step 3: Configure Paywall** - Choose model (Embed $5.99, Native $29.90, Free)
- **Step 4: Launch Token** - Set token supply, confirm 70/30 split
- **Step 5: Publish** - Review and go live

#### 1.2 Video Upload Component
```typescript
// Features:
- Drag-and-drop upload
- Progress bar
- Preview generation
- Bunny.net integration
- Auto-thumbnail extraction
```

#### 1.3 Paywall Configuration
```typescript
// Show:
- Revenue comparison (5.99 vs 29.90 vs free)
- Estimated earnings
- Paywall type selector
- Preview of paywall UI
```

#### 1.4 Token Launch Confirmation
```typescript
// Display:
- Token name (auto-generated from video title)
- Total supply
- Creator allocation (70%)
- Platform allocation (30%)
- Smart contract address
- Launch button
```

#### 1.5 Success Screen
```typescript
// Show:
- Congratulations message
- Video link
- Token contract address
- Share on social media buttons
- Next steps (promote video, monitor earnings)
```

### Database Changes
- Add `onboarding_status` to users table (pending, in_progress, completed)
- Add `first_video_id` to users table
- Track onboarding completion metrics

### API Endpoints
- `POST /api/onboarding/start` - Initialize onboarding
- `POST /api/onboarding/upload-video` - Upload to Bunny
- `POST /api/onboarding/configure-paywall` - Save paywall config
- `POST /api/onboarding/launch-token` - Deploy smart contract
- `GET /api/onboarding/status` - Get current step

### UI/UX Details
- Progress bar showing current step (1/5, 2/5, etc.)
- "Back" button to edit previous steps
- "Save Draft" to continue later
- Estimated time: 15 minutes
- Mobile-responsive design
- Dark theme with accent colors (green for success, orange for action)

---

## 👥 Feature 2: Social Features (4h)

### Purpose
Build community engagement with profiles, follows, comments, and messaging.

### Components to Build

#### 2.1 Creator Profile Page (`/creator/:creatorId`)
```typescript
// Display:
- Creator avatar + banner
- Bio + social links
- Follower/following count
- Follow button
- Total videos
- Total earnings
- Recent videos grid
- Top performing videos
- Subscriber badge (if applicable)
```

#### 2.2 Follow System
```typescript
// Features:
- Follow/unfollow button
- Follower list modal
- Following list modal
- Notifications when followed
- Follow suggestions based on interests
```

#### 2.3 Comments System (Realtime)
```typescript
// Features:
- Comment form below video
- Nested replies (1 level)
- Like comments
- Delete own comments
- Realtime updates via Supabase
- Timestamp (e.g., "2 hours ago")
- Creator badge on creator's comments
- Pagination (10 comments per page)
```

#### 2.4 Direct Messaging
```typescript
// Features:
- Creator-to-creator messaging
- Conversation list
- Message history
- Typing indicator
- Read receipts
- Notification on new message
- Block user option
```

#### 2.5 Notifications
```typescript
// Types:
- Someone followed you
- New comment on your video
- Someone replied to your comment
- New message received
- Video reached milestone (100 views, 1000 views)
- Notification bell in header
- Notification center page
```

### Database Changes
- Create `follows` table (follower_id, following_id, created_at)
- Create `comments` table (user_id, video_id, content, parent_comment_id, created_at)
- Create `messages` table (sender_id, recipient_id, content, read_at, created_at)
- Create `notifications` table (user_id, type, related_id, read_at, created_at)
- Add `bio` and `avatar_url` to users table

### API Endpoints
- `POST /api/follows/follow` - Follow creator
- `DELETE /api/follows/unfollow` - Unfollow creator
- `GET /api/follows/followers/:creatorId` - Get followers
- `POST /api/comments/create` - Create comment
- `DELETE /api/comments/:commentId` - Delete comment
- `POST /api/messages/send` - Send message
- `GET /api/messages/conversations` - Get conversations
- `POST /api/notifications/mark-read` - Mark notification as read

### Realtime Features
- Comments appear instantly for all viewers
- Follow count updates in real-time
- Message notifications pop up
- Typing indicator while composing

### UI/UX Details
- Comments section below video player
- Creator profile accessible from video page
- Follow button in header when viewing creator profile
- Messages icon in header with unread count
- Notification bell with unread badge
- Mobile-responsive design

---

## 📊 Feature 3: Analytics Dashboard (4h)

### Purpose
Give creators detailed insights into video performance and earnings.

### Components to Build

#### 3.1 Analytics Overview Page (`/analytics`)
```typescript
// Display:
- Date range selector (7d, 30d, 90d, all-time)
- Total views
- Total earnings (USDC)
- Total shares sold
- Average watch time
- Engagement rate (likes/views)
```

#### 3.2 Video Performance Chart
```typescript
// Show:
- Views over time (line chart)
- Earnings over time (bar chart)
- Shares sold over time
- Engagement metrics
- Selectable date range
- Comparison with previous period
```

#### 3.3 Earnings Breakdown
```typescript
// Display:
- Paywall earnings (if applicable)
- Boost earnings (20% from boosts)
- Share dividend earnings
- Total earnings
- Earnings by video
- Earnings by date
- Withdrawal history
```

#### 3.4 Video Analytics Table
```typescript
// Show for each video:
- Video title
- Views
- Earnings (USDC)
- Shares sold
- Watch time (hours)
- Engagement rate
- Status (published, draft, archived)
- Action buttons (view, edit, analytics)
```

#### 3.5 Audience Insights
```typescript
// Display:
- Top countries (by views)
- Top referral sources
- Viewer demographics (if available)
- Peak watch times
- Device breakdown (mobile, desktop)
- Repeat viewers
```

#### 3.6 Earnings Withdrawal
```typescript
// Features:
- Minimum withdrawal amount: 10 USDC
- Withdrawal history
- Pending withdrawals
- Withdraw to wallet button
- Withdrawal status tracking
- Transaction hash link
```

### Database Queries
- Aggregate views by date
- Sum earnings by type (paywall, boosts, dividends)
- Count shares sold
- Calculate watch time
- Track referral sources
- Analyze viewer geography

### API Endpoints
- `GET /api/analytics/overview` - Get summary stats
- `GET /api/analytics/videos` - Get all videos with stats
- `GET /api/analytics/video/:videoId` - Get single video analytics
- `GET /api/analytics/earnings` - Get earnings breakdown
- `GET /api/analytics/audience` - Get audience insights
- `POST /api/analytics/withdraw` - Request withdrawal

### Charts & Visualizations
- Line chart: Views/earnings over time (Recharts)
- Bar chart: Earnings by video
- Pie chart: Earnings breakdown (paywall vs boosts vs dividends)
- Geo map: Views by country
- Table: Video performance metrics

### UI/UX Details
- Dark theme with accent colors
- Responsive design (mobile, tablet, desktop)
- Export analytics as CSV
- Share analytics link (public or private)
- Comparison mode (compare 2 videos)
- Alerts for milestones (100 views, 1000 views, $100 earned)

---

## 🔧 Implementation Order

1. **Week 1: Creator Onboarding** (4h)
   - Build wizard UI
   - Integrate Bunny upload
   - Deploy smart contract
   - Test end-to-end

2. **Week 2: Social Features** (4h)
   - Build profile pages
   - Implement follow system
   - Add comments with Realtime
   - Add messaging

3. **Week 3: Analytics** (4h)
   - Build dashboard
   - Create charts
   - Implement analytics queries
   - Add withdrawal system

---

## 📈 Success Metrics

### Onboarding
- Target: 80% of creators complete onboarding
- Metric: Track completion rate
- Goal: Reduce time to first video from 30 min to 15 min

### Social Features
- Target: 50% of users follow at least 1 creator
- Metric: Track follow/unfollow rates
- Goal: Increase engagement (comments, messages)

### Analytics
- Target: 70% of creators check analytics weekly
- Metric: Track dashboard visits
- Goal: Improve retention through insights

---

## 🚀 Launch Plan

1. **Beta Testing** - Invite 10 creators to test features
2. **Feedback** - Collect feedback and iterate
3. **Launch** - Roll out to all creators
4. **Marketing** - Promote new features in announcements
5. **Support** - Monitor usage and provide support

---

**Estimated Total Time**: 12 hours
**Estimated Launch**: 3-4 weeks after v1.0
**Priority**: High (core features for creator retention)
