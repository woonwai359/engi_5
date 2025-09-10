  const { test, expect } = require('@playwright/test');


     test.describe('API test', () => {
     test('basic test', async ({ request }) => {
       const response = await request.get('https://reqres.in/api/users/2');  // ใช้ baseURL จาก config
       console.log("Url:",response.url());
       console.log("Status:",response.status());
       console.log("Response OK:",response.ok());
       expect(response.ok()).toBeTruthy();
       const body = await response.json();
       console.log("body.data.id:",body.data.id);
       expect(body.data.id).toBe(2);
     });
});