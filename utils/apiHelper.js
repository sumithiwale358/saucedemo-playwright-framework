class ApiHelper {
  constructor(request) {
    this.request = request;
  }

  async getUsers() {
    const response = await this.request.get(
      'https://jsonplaceholder.typicode.com/users'
    );
    return response;
  }

  async getUserById(userId) {
    const response = await this.request.get(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    return response;
  }

  async createPost(title, body, userId) {
    const response = await this.request.post(
      'https://jsonplaceholder.typicode.com/posts',
      {
        data: {
          title: title,
          body: body,
          userId: userId
        }
      }
    );
    return response;
  }

  async deletePost(postId) {
    const response = await this.request.delete(
      `https://jsonplaceholder.typicode.com/posts/${postId}`
    );
    return response;
  }
}

module.exports = { ApiHelper };