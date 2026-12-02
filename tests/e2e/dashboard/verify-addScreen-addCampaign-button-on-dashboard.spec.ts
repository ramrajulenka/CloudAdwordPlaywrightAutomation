
import { test } from "../../fixtures/test-fixtures";
import { testData } from "../../test-data/deshboard-data";

test("Verify the Add Buttons in the Dashboard", async ({
  dashboard,
  util,
}) => {
  // Step 1: Launch the Dashboard
  await dashboard.launchDashboard();

  // Step 2: Click the Add Player button
  await util.action.clickElement(dashboard.addPlayerButton);

  // Step 3: Verify the Add Player page
  await util.assert.toHaveText(
    dashboard.addPlayerPageText,testData.Dashboard.addPlayer
  );

  // Step 4: Navigate back to the Dashboard
  await util.action.goBack();

  // Step 5: Verify the Dashboard page
 await util.assert.toHaveText(dashboard.Title,testData.Dashboard.title);

  // Step 6: Click the Add Campaign button
  await util.action.clickElement(dashboard.addCampaignButton);

  // Step 7: Verify the Create Campaign page
  await util.assert.toHaveText(
    dashboard.addCampaignPageText,testData.Dashboard.addCampaign
  );
});
