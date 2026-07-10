# Database Schema

MongoDB collections used by `advisor-backend`.

---

## Collection: `users`

```js
{
  _id:               ObjectId,
  name:              String,          // required
  email:             String,          // required, unique, lowercase
  passwordHash:      String,          // null for OAuth users
  provider:          "local"|"google",
  providerId:        String,          // OAuth sub
  riskProfile:       "conservative"|"moderate"|"aggressive",
  investmentHorizon: "short"|"medium"|"long",
  createdAt:         Date,
  updatedAt:         Date
}
```

---

## Collection: `conversations`

```js
{
  _id:      ObjectId,
  userId:   ObjectId,  // ref → users
  title:    String,
  status:   "active"|"completed"|"archived",
  messages: [
    {
      role:      "user"|"assistant"|"system",
      content:   String,
      createdAt: Date
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

---

## Collection: `reports`

```js
{
  _id:              ObjectId,
  userId:           ObjectId,   // ref → users
  conversationId:   ObjectId,   // ref → conversations
  summary:          String,
  riskProfile:      String,
  investmentHorizon: String,
  recommendations: [
    {
      name:          String,
      category:      String,
      cagr:          Number,    // 3-yr CAGR as decimal (e.g. 0.15)
      minInvestment: Number,    // INR
      amcName:       String,
      schemeCode:    String
    }
  ],
  analyticsData: Mixed,         // raw response from analytics service
  createdAt:     Date,
  updatedAt:     Date
}
```

---

## Indexes

| Collection | Field | Type |
|------------|-------|------|
| `users` | `email` | Unique |
| `conversations` | `userId` | Non-unique |
| `reports` | `userId` | Non-unique |
| `reports` | `conversationId` | Non-unique |
