const { test, expect } = require("../fixtures");

const TOYS_URL = `/api/products?productConstraints=${JSON.stringify({ category: "toys", page: 1 })}`;

test.describe("REST API", { tag: "@api" }, () => {
  let toy;

  test.beforeAll(async ({ adminApi }) => {
    const response = await adminApi.get(TOYS_URL);
    const body = await response.json();
    toy = body.currPageProducts[0];
  });

  test("TC-12 GET returns products", async ({ adminApi }) => {
    const response = await adminApi.get(TOYS_URL);
    expect(response.status()).toBe(200);
    expect((await response.json()).totalProducts).toBe(1);
  });

  test("TC-13 PUT replaces a product", async ({ adminApi }) => {
    const response = await adminApi.put(`/api/products/${toy._id}`, { data: { ...toy, price: 45 } });
    expect(response.status()).toBe(200);
    expect((await response.json()).product.price).toBe(45);
  });

  test("TC-14 POST, PATCH and DELETE a coupon", async ({ adminApi }) => {
    const created = await adminApi.post("/api/coupons", {
      data: { couponCode: "API10", discountPercentage: 10, expiryDate: "2030-01-01" },
    });
    expect(created.status()).toBe(201);
    const couponUrl = `/api/coupons/${(await created.json()).coupon._id}`;

    const updated = await adminApi.patch(couponUrl, {
      data: { discountPercentage: 25, expiryDate: "2030-01-01" },
    });
    expect((await updated.json()).coupon.discountPercentage).toBe(25);

    const deleted = await adminApi.delete(couponUrl);
    expect(deleted.status()).toBe(200);
  });

  test("TC-15 guest cannot read coupons", async ({ request }) => {
    const response = await request.get("http://localhost:3000/api/coupons?currPage=1");
    expect(response.status()).toBe(401);
  });
});
