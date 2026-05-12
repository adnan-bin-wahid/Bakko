# 📋 PulsarChat - Manual Testing Guide

This document provides step-by-step instructions to manually test all functionality of the PulsarChat system as per the project requirements.

## 🎯 Testing Objectives

Verify the following features work correctly:

1. **Login-based Authentication** - Users must sign in to access the chatbot
2. **LLM-Powered Chat** - Users can ask questions and receive AI-generated responses
3. **Chat History Storage** - All conversations are saved per user account
4. **Persistent History** - Users can view previous conversations after logging back in
5. **Full Workflow Integration** - Authentication → Chat → Storage → Retrieval

---

## ✅ Pre-Testing Setup

### 1. Verify System is Running

```bash
# Check all containers are up
docker-compose ps
```

**Expected Output:**

- All 5 services should show status "Up" and "healthy"
- Backend: Port 8000
- Frontend: Port 3000
- Database: Port 5432
- Redis: Port 6379
- Ollama: Port 11434

### 2. Verify AI Model is Loaded

```bash
# Check model status
docker exec -it pulsarchat_ollama ollama list
```

**Expected Output:**

```
NAME            ID              SIZE      MODIFIED
llama3.2:3b     a80c4f17acd5    2.0 GB    X minutes ago
```

### 3. Check Health Endpoints

**Backend Health:**

```bash
curl http://localhost:8000/health
```

**Expected Response:**

```json
{
  "status": "healthy",
  "database": "connected",
  "service": "pulsarchat-api"
}
```

**Frontend Access:**

- Open browser to http://localhost:3000
- Should see PulsarChat login page

---

## 🧪 Test Cases

## Test Suite 1: Authentication System

### Test 1.1: User Registration (New User Sign-up)

**Objective:** Verify new users can create an account

**Steps:**

1. Open http://localhost:3000 in browser
2. Click "Sign up" link
3. Fill in the registration form:
   - Username: `testuser1`
   - Email: `testuser1@example.com`
   - Password: `SecurePass123`
   - Full Name: `Test User One`
4. Click "Sign up" button

**Expected Result:**

- ✅ Registration successful message appears
- ✅ User is NOT automatically logged in
- ✅ Redirected to login page
- ✅ No error messages displayed

**Pass Criteria:** User account created successfully

---

### Test 1.2: User Login (Successful Authentication)

**Objective:** Verify registered users can log in

**Steps:**

1. From login page at http://localhost:3000/login
2. Enter credentials:
   - Email: `testuser1@example.com`
   - Password: `SecurePass123`
3. Click "Sign in" button

**Expected Result:**

- ✅ Login successful
- ✅ Redirected to chat dashboard (http://localhost:3000/chat)
- ✅ User sees empty conversation list (first time)
- ✅ Navigation shows user information/logout option

**Pass Criteria:** User successfully authenticated and redirected to chat interface

---

### Test 1.3: Invalid Login Attempts

**Objective:** Verify system rejects invalid credentials

**Test 1.3a - Wrong Password:**

1. Go to login page
2. Enter:
   - Email: `testuser1@example.com`
   - Password: `WrongPassword`
3. Click "Sign in"

**Expected Result:**

- ❌ Login fails
- ✅ Error message: "Invalid credentials" or similar
- ✅ User remains on login page

**Test 1.3b - Non-existent User:**

1. Go to login page
2. Enter:
   - Email: `nonexistent@example.com`
   - Password: `AnyPassword123`
3. Click "Sign in"

**Expected Result:**

- ❌ Login fails
- ✅ Error message displayed
- ✅ User remains on login page

**Pass Criteria:** System properly validates credentials and shows appropriate error messages

---

### Test 1.4: Protected Routes (Authorization Check)

**Objective:** Verify chat interface is protected and requires authentication

**Steps:**

1. Open new incognito/private browser window
2. Try to access http://localhost:3000/chat directly (without logging in)

**Expected Result:**

- ✅ Access denied
- ✅ Automatically redirected to login page
- ✅ Cannot access chat interface without valid authentication

**Pass Criteria:** Protected routes enforce authentication

---

## Test Suite 2: Chat Functionality with LLM

### Test 2.1: First Message (New Conversation)

**Objective:** Verify user can send messages and receive AI responses

**Pre-requisite:** User must be logged in (complete Test 1.2)

**Steps:**

1. From chat dashboard, click "New Conversation" or start typing
2. Enter message: `Hello! What is artificial intelligence?`
3. Press Enter or click Send button

**Expected Result:**

- ✅ Message appears in chat interface immediately
- ✅ "Typing..." indicator shows AI is generating response
- ✅ AI response starts streaming in real-time (word by word)
- ✅ Complete response appears within 5-30 seconds
- ✅ Response is relevant to the question about AI
- ✅ Conversation is automatically saved with title "New Conversation" or similar

**Pass Criteria:**

- User message sent successfully
- AI generates and displays response
- No error messages

---

### Test 2.2: Multi-turn Conversation

**Objective:** Verify AI maintains context in conversation

**Pre-requisite:** Complete Test 2.1

**Steps:**

1. In the same conversation, send: `Can you explain it in simpler terms?`
2. Wait for response
3. Send: `Give me a real-world example`
4. Wait for response

**Expected Result:**

- ✅ Each message gets a response
- ✅ AI responses reference previous messages (shows context awareness)
- ✅ All messages appear in chronological order
- ✅ Conversation history is visible in the chat window
- ✅ Message count updates in conversation list

**Pass Criteria:** AI maintains conversation context across multiple exchanges

---

### Test 2.3: Multiple Conversations

**Objective:** Verify users can create multiple separate conversations

**Steps:**

1. Click "New Conversation" button
2. Send message: `What is machine learning?`
3. Wait for response
4. Create another new conversation
5. Send message: `Tell me about Python programming`
6. Wait for response

**Expected Result:**

- ✅ Three separate conversations visible in sidebar
- ✅ Each conversation maintains its own history
- ✅ Switching between conversations shows correct messages
- ✅ Conversations have different titles or timestamps
- ✅ AI responses are contextually appropriate to each conversation

**Pass Criteria:** Multiple independent conversations can be maintained

---

### Test 2.4: Streaming Response

**Objective:** Verify real-time streaming of AI responses

**Steps:**

1. Send a message that requires a long response: `Write a detailed explanation of how computers work`
2. Observe the response as it appears

**Expected Result:**

- ✅ Response appears incrementally (word by word or phrase by phrase)
- ✅ No waiting for complete response before display begins
- ✅ Smooth streaming without interruptions
- ✅ "Typing..." or streaming indicator visible during generation
- ✅ Indicator disappears when response is complete

**Pass Criteria:** Responses stream in real-time, not delivered all at once

---

## Test Suite 3: Chat History Storage & Persistence

### Test 3.1: History Persistence (Single Session)

**Objective:** Verify conversations are saved during active session

**Steps:**

1. While logged in, note the number of conversations and their messages
2. Navigate away from chat page (click browser back or type a different URL)
3. Navigate back to http://localhost:3000/chat

**Expected Result:**

- ✅ All conversations still visible in sidebar
- ✅ All messages in each conversation preserved
- ✅ No data loss during navigation
- ✅ Conversation order maintained

**Pass Criteria:** Data persists within same browser session

---

### Test 3.2: History Persistence (After Logout)

**Objective:** Verify conversations are saved to database after logout

**Steps:**

1. While logged in as `testuser1@example.com`, note all conversations and messages
2. Click "Logout" button
3. Verify redirected to login page
4. Log back in with same credentials:
   - Email: `testuser1@example.com`
   - Password: `SecurePass123`

**Expected Result:**

- ✅ All previous conversations appear in sidebar
- ✅ All messages in each conversation are intact
- ✅ Conversation order preserved
- ✅ No data loss after logout/login cycle
- ✅ Can continue any previous conversation

**Pass Criteria:** Complete chat history persists across logout/login cycles

---

### Test 3.3: User Isolation (Multi-User Test)

**Objective:** Verify each user sees only their own conversations

**Steps:**

1. While logged in as `testuser1@example.com`, note the conversations
2. Logout
3. Register a new user:
   - Username: `testuser2`
   - Email: `testuser2@example.com`
   - Password: `SecurePass456`
   - Full Name: `Test User Two`
4. Login as `testuser2@example.com`
5. Create a new conversation and send: `Hello from user 2`
6. Logout
7. Login back as `testuser1@example.com`

**Expected Result:**

- ✅ User 2 starts with empty conversation list (no access to User 1's data)
- ✅ User 2 can create their own conversations
- ✅ When User 1 logs back in, only User 1's conversations are visible
- ✅ User 1 cannot see User 2's conversations
- ✅ Data is properly isolated between users

**Pass Criteria:** Users can only access their own conversations - data isolation is enforced

---

### Test 3.4: Long-term Persistence (Database Verification)

**Objective:** Verify data is actually stored in database, not just memory

**Steps:**

1. Login and create a conversation with several messages
2. Note the conversation details
3. Stop all containers: `docker-compose down`
4. Restart all containers: `docker-compose up -d`
5. Wait 30 seconds for services to start
6. Login with same credentials

**Expected Result:**

- ✅ All conversations restored after system restart
- ✅ All messages intact
- ✅ No data loss despite container restart
- ✅ Proves data is in PostgreSQL database, not just memory

**Pass Criteria:** Data survives complete system restart

---

## Test Suite 4: Full Workflow Integration

### Test 4.1: Complete User Journey (End-to-End)

**Objective:** Test the entire workflow from signup to conversation retrieval

**Steps:**

**Phase 1 - Registration & First Use:**

1. Open http://localhost:3000
2. Click "Sign up"
3. Register user:
   - Username: `endtoendtest`
   - Email: `e2e@example.com`
   - Password: `TestPass123`
4. Login with these credentials
5. Create first conversation: `What is the capital of France?`
6. Create second conversation: `Explain quantum computing`
7. Send follow-up in first conversation: `What's the population?`
8. Logout

**Phase 2 - Return User Experience:** 9. Close browser completely 10. Reopen browser and go to http://localhost:3000 11. Login as `e2e@example.com` 12. Verify both conversations are visible 13. Click on first conversation 14. Verify all messages are present 15. Send new message: `Tell me about French culture` 16. Verify response received

**Expected Result:**

- ✅ Complete signup → login → chat → logout → login → history workflow works
- ✅ All conversations preserved across sessions
- ✅ Can seamlessly continue previous conversations
- ✅ New messages saved to existing conversations
- ✅ No errors at any step

**Pass Criteria:** Entire user journey completes successfully without any issues

---

### Test 4.2: Conversation Management

**Objective:** Verify users can manage their conversations

**Steps:**

1. Login to account with multiple conversations
2. Test conversation switching:
   - Click different conversations in sidebar
   - Verify correct messages load for each
3. Test conversation creation:
   - Create 3 new conversations with different topics
   - Verify all appear in list
4. Test conversation deletion (if implemented):
   - Delete a conversation
   - Verify it's removed from list
   - Verify other conversations unaffected

**Expected Result:**

- ✅ Can switch between conversations smoothly
- ✅ Messages load correctly for each conversation
- ✅ New conversations created successfully
- ✅ Conversation list updates in real-time

**Pass Criteria:** Conversation management features work correctly

---

## Test Suite 5: API Testing (Backend Verification)

### Test 5.1: Authentication API

**Objective:** Verify backend authentication endpoints work correctly

**Register:**

```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "apitest",
    "email": "apitest@example.com",
    "password": "ApiTest123",
    "full_name": "API Test User"
  }'
```

**Expected:** Returns 201 with user object

**Login:**

```bash
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "apitest@example.com",
    "password": "ApiTest123"
  }'
```

**Expected:** Returns access_token and refresh_token

---

### Test 5.2: Protected Endpoints

**Get User Profile:**

```bash
TOKEN="<your-access-token-from-login>"
curl http://localhost:8000/api/v1/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

**Expected:** Returns user information

**Get Conversations:**

```bash
curl http://localhost:8000/api/v1/chat/conversations \
  -H "Authorization: Bearer $TOKEN"
```

**Expected:** Returns list of conversations for authenticated user

---

## 🎯 Testing Checklist Summary

Use this checklist to track your testing progress:

### Authentication

- [ ] User registration works
- [ ] User login works
- [ ] Invalid credentials rejected
- [ ] Protected routes enforce authentication
- [ ] Logout works correctly

### Chat Functionality

- [ ] Can send messages to AI
- [ ] AI responds with relevant answers
- [ ] Multi-turn conversations work
- [ ] Context is maintained
- [ ] Multiple conversations can be created
- [ ] Streaming responses work

### History & Persistence

- [ ] Conversations saved during session
- [ ] History persists after logout
- [ ] History persists after system restart
- [ ] Users only see their own conversations
- [ ] Can continue previous conversations

### Full Workflow

- [ ] Complete signup → chat → logout → login workflow works
- [ ] Conversation switching works
- [ ] Real-time updates work
- [ ] No data loss at any point

### API Testing

- [ ] Authentication endpoints work
- [ ] Protected endpoints require tokens
- [ ] API documentation accessible

---

## 📊 Test Results Template

Use this template to document your test results:

```
Test Date: ___________
Tester Name: ___________
Environment: Production / Development / Local

Test Suite 1: Authentication System
- Test 1.1: [ PASS / FAIL ] - Notes: ___________
- Test 1.2: [ PASS / FAIL ] - Notes: ___________
- Test 1.3: [ PASS / FAIL ] - Notes: ___________
- Test 1.4: [ PASS / FAIL ] - Notes: ___________

Test Suite 2: Chat Functionality
- Test 2.1: [ PASS / FAIL ] - Notes: ___________
- Test 2.2: [ PASS / FAIL ] - Notes: ___________
- Test 2.3: [ PASS / FAIL ] - Notes: ___________
- Test 2.4: [ PASS / FAIL ] - Notes: ___________

Test Suite 3: History Storage
- Test 3.1: [ PASS / FAIL ] - Notes: ___________
- Test 3.2: [ PASS / FAIL ] - Notes: ___________
- Test 3.3: [ PASS / FAIL ] - Notes: ___________
- Test 3.4: [ PASS / FAIL ] - Notes: ___________

Test Suite 4: Full Workflow
- Test 4.1: [ PASS / FAIL ] - Notes: ___________
- Test 4.2: [ PASS / FAIL ] - Notes: ___________

Test Suite 5: API Testing
- Test 5.1: [ PASS / FAIL ] - Notes: ___________
- Test 5.2: [ PASS / FAIL ] - Notes: ___________

Overall Result: [ PASS / FAIL ]
Critical Issues: ___________
```

---

## 🐛 Reporting Issues

If any test fails, document:

1. Test case number and name
2. Steps to reproduce
3. Expected result
4. Actual result
5. Screenshots or error messages
6. Browser/environment details

---

**Testing completed successfully = All requirements from proposal are met! ✅**
