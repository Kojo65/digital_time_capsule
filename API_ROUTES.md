# Digital Time Capsule - API Routes

## Overview
This document describes all the API endpoints for the Digital Time Capsule application.

## Authentication

All authentication routes are prefixed with `/api/auth`.

### Register a New User
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Auth Required**: No
- **Data Params**:
  ```json
  {
    "name": "[string]",
    "email": "[string]",
    "password": "[string]"
  }
  ```
- **Success Response**:
  - **Code**: 201
  - **Content**:
    ```json
    {
      "token": "[jwt_token]",
      "user": {
        "id": "[user_id]",
        "name": "[name]",
        "email": "[email]"
      }
    }
    ```
- **Error Response**:
  - **Code**: 400 BAD REQUEST
  - **Content**: `{ "message": "User already exists" }`
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error registering user" }`

### Login
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Auth Required**: No
- **Data Params**:
  ```json
  {
    "email": "[string]",
    "password": "[string]"
  }
  ```
- **Success Response**:
  - **Code**: 200
  - **Content**:
    ```json
    {
      "token": "[jwt_token]",
      "user": {
        "id": "[user_id]",
        "name": "[name]",
        "email": "[email]"
      }
    }
    ```
- **Error Response**:
  - **Code**: 400 BAD REQUEST
  - **Content**: `{ "message": "Invalid credentials" }`
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error logging in" }`

### Logout
- **URL**: `/api/auth/logout`
- **Method**: `POST`
- **Auth Required**: No
- **Success Response**:
  - **Code**: 200
  - **Content**: `{ "message": "Logged out successfully" }`

### Get User Status
- **URL**: `/api/auth/status`
- **Method**: `GET`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **Success Response**:
  - **Code**: 200
  - **Content**:
    ```json
    {
      "user": {
        "id": "[user_id]"
      }
    }
    ```
- **Error Response**:
  - **Code**: 401 UNAUTHORIZED
  - **Content**: `{ "message": "No token provided" }` or `{ "message": "Invalid token" }`

## Capsules

All capsule routes are prefixed with `/api/capsules`.

### Create a New Capsule
- **URL**: `/api/capsules`
- **Method**: `POST`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **Data Params**:
  ```json
  {
    "title": "[string]",
    "content": "[string]",
    "unlockDate": "[ISO 8601 date string]",
    "visibility": "[private|shared]"
  }
  ```
- **Success Response**:
  - **Code**: 201
  - **Content**: `[Capsule Object]`
- **Error Response**:
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error creating capsule" }`

### Get All User Capsules
- **URL**: `/api/capsules`
- **Method**: `GET`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **Success Response**:
  - **Code**: 200
  - **Content**: `[Array of Capsule Objects]`
- **Error Response**:
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error fetching capsules" }`

### Get a Specific Capsule
- **URL**: `/api/capsules/:id`
- **Method**: `GET`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **URL Params**:
  - `id=[ObjectId]` (required)
- **Success Response**:
  - **Code**: 200
  - **Content**: `[Capsule Object]`
- **Error Response**:
  - **Code**: 404 NOT FOUND
  - **Content**: `{ "message": "Capsule not found" }`
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error fetching capsule" }`

### Update a Capsule
- **URL**: `/api/capsules/:id`
- **Method**: `PUT`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **URL Params**:
  - `id=[ObjectId]` (required)
- **Data Params**:
  ```json
  {
    "title": "[string]",
    "content": "[string]",
    "unlockDate": "[ISO 8601 date string]",
    "visibility": "[private|shared]"
  }
  ```
- **Success Response**:
  - **Code**: 200
  - **Content**: `[Updated Capsule Object]`
- **Error Response**:
  - **Code**: 404 NOT FOUND
  - **Content**: `{ "message": "Capsule not found" }`
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error updating capsule" }`

### Delete a Capsule
- **URL**: `/api/capsules/:id`
- **Method**: `DELETE`
- **Auth Required**: Yes (Bearer Token)
- **Headers**: 
  ```json
  {
    "Authorization": "Bearer [token]"
  }
  ```
- **URL Params**:
  - `id=[ObjectId]` (required)
- **Success Response**:
  - **Code**: 200
  - **Content**: `{ "message": "Capsule deleted successfully" }`
- **Error Response**:
  - **Code**: 404 NOT FOUND
  - **Content**: `{ "message": "Capsule not found" }`
  - **Code**: 500 INTERNAL SERVER ERROR
  - **Content**: `{ "message": "Error deleting capsule" }`

## Data Models

### User Object
```json
{
  "_id": "[ObjectId]",
  "name": "[string]",
  "email": "[string]",
  "createdAt": "[ISO 8601 date string]",
  "updatedAt": "[ISO 8601 date string]"
}
```

### Capsule Object
```json
{
  "_id": "[ObjectId]",
  "title": "[string]",
  "content": "[string]",
  "unlockDate": "[ISO 8601 date string]",
  "status": "[locked|unlocked]",
  "visibility": "[private|shared]",
  "createdBy": "[ObjectId]",
  "createdAt": "[ISO 8601 date string]",
  "updatedAt": "[ISO 8601 date string]"
}
```

## Error Handling

All error responses follow this format:
```json
{
  "message": "[Error message]",
  "error": "[Error details - optional]"
}
```

Common HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 404: Not Found
- 500: Internal Server Error