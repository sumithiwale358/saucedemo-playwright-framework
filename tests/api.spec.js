const { test, expect } = require('@playwright/test');
const { ApiHelper } = require('../utils/apiHelper');

test.describe('API Tests', () => {

  test('Get all users should return 200', async ({ request }) => {
    const api = new ApiHelper(request);

    const response = await api.getUsers();

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);

    console.log('Total users:', body.length);
  });

  test('Get user by ID should return correct user', async ({ request }) => {
    const api = new ApiHelper(request);

    const response = await api.getUserById(1);

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();

    console.log('User name:', body.name);
  });

  test('Create post should return 201', async ({ request }) => {
    const api = new ApiHelper(request);

    const response = await api.createPost(
      'My Test Post',
      'This is the post body',
      1
    );

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.id).toBeTruthy();
    expect(body.title).toBe('My Test Post');

    console.log('Created post ID:', body.id);
  });

  test('Delete post should return 200', async ({ request }) => {
    const api = new ApiHelper(request);

    const response = await api.deletePost(1);
    console.log('Delete response status:', response.status());

    expect(response.status()).toBe(200);
  });

});