
const { test, expect } = require('@playwright/test');
const { API_URL } = require('../../config/api.config');

test.describe('Posts API Tests', () => {

  test('TC_API_001 - Verify GET All Posts', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts`);
    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(posts.length).toBe(100);
    expect(posts[0]).toHaveProperty('id');
    expect(posts[0]).toHaveProperty('title');
    expect(posts[0]).toHaveProperty('body');
  });

  test('TC_API_002 - Verify GET Single Post', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/1`);
    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('TC_API_003 - Verify POST Create New Post', async ({ request }) => {
    const newPost = {
      title: 'Playwright API Testing',
      body: 'This is my first API POST test.',
      userId: 1,
    };

    const response = await request.post(`${API_URL}/posts`, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const post = await response.json();
    expect(post.title).toBe(newPost.title);
    expect(post.body).toBe(newPost.body);
    expect(post.userId).toBe(newPost.userId);
    expect(post.id).toBeTruthy();
  });

  test('TC_API_004 - Verify DELETE Post', async ({ request }) => {
    const response = await request.delete(`${API_URL}/posts/1`);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    expect(responseBody).toEqual({});
  });

  test('TC_API_005 - Verify PUT Update Post', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated by Playwright',
      body: 'This post was updated using PUT request.',
      userId: 1,
    };

    const response = await request.put(`${API_URL}/posts/1`, {
      data: updatedPost,
    });

    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.title).toBe(updatedPost.title);
    expect(post.body).toBe(updatedPost.body);
    expect(post.userId).toBe(updatedPost.userId);
  });

  test('TC_API_006 - Verify PATCH Update Post', async ({ request }) => {
    const updatedData = {
      title: 'Title Updated Using PATCH',
    };

    const response = await request.patch(`${API_URL}/posts/1`, {
      data: updatedData,
    });

    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.title).toBe(updatedData.title);
  });

  test('TC_API_007 - Verify GET Non-Existing Post', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/9999`);
    expect(response.status()).toBe(404);
  });

  test('TC_API_008 - Verify GET Posts By User ID', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts?userId=1`);
    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('TC_API_009 - Verify API Request Headers', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/1`, {
      headers: {
        Accept: 'application/json',
      },
    });

    expect(response.status()).toBe(200);

    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('application/json');

    const post = await response.json();
    expect(post.id).toBe(1);
  });

  test('TC_API_010 - Verify POST Response Data', async ({ request }) => {
    const newPost = {
      title: 'API Response Validation',
      body: 'Validating API response data with Playwright.',
      userId: 5,
    };

    const response = await request.post(`${API_URL}/posts`, {
      data: newPost,
    });

    expect(response.status()).toBe(201);

    const post = await response.json();

    expect(post).toMatchObject({
      title: newPost.title,
      body: newPost.body,
      userId: newPost.userId,
    });

    expect(post.id).toBeTruthy();
  });

});
