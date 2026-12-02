
import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/deshboard-data";

test("Verify the Total Player Card on Dashboard", async ({
  dashboard,
  util,
}) => {
  // Step 1: Launch the Dashboard
  await dashboard.launchDashboard();

  // Step 2: Verify the Total Player Card Text
  await util.assert.toHaveText(
    dashboard.totalPlayersText,
    testData.TotalPlayer.text
  );

  // Step 3: Verify the Total Player Icon
  await util.assert.toBeVisible(
    dashboard.totalPlayersIcon
  );

  // Step 4: Verify the Total Player Count
  await util.assert.toBeTextCount(
    await dashboard.TotalScreensCount(),testData.TotalPlayer.count
  );
});
