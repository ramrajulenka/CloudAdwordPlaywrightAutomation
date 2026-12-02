
import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/deshboard-data";

test("Verify the Online Screens Card on Dashboard", async ({
  dashboard,
  util,
}) => {
  // Step 1: Launch the Dashboard
  await dashboard.launchDashboard();

  // Step 2: Verify the Online Screens Card Title
  await util.assert.toHaveText(
    dashboard.onlineScreenTitle,
    testData.OnlinePlayer.text
  );

  // Step 3: Verify the Online Screens Icon
  await util.assert.toBeVisible(
    dashboard.onlineScreenIcon
  );

  // Step 4: Verify the Online Screens Count
  await util.assert.toBeTextCount(
    await dashboard.OnlineScreensCount(),
    testData.OnlinePlayer.count
  );
});
