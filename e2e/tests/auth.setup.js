const { test } = require("../fixtures");

// Logs in once per role and saves the session for the other tests
for (const role of ["Admin", "User"])
  test(`save ${role} session`, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.loginAsDemo(role);
    await page.context().storageState({ path: `.auth/${role.toLowerCase()}.json` });
  });
