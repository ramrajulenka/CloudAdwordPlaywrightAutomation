import { register } from "node:module";
import {test} from "../../fixtures/test-fixtures"
import { LoginPage } from "../../pages/login-page"

test("Verify The All UI Elements In The Dashboard Page",async({dashboard,util})=>{


  // Step 1: Launch the application and log in
  await dashboard.launchDashboard();

  // Step 2: Verify Dashboard Title
  await util.assert.toBeVisible(dashboard.Title);
  await util.assert.toHaveText(dashboard.Title, "Dashboard");

  // Step 3: Verify Cloud ID
  await util.assert.toBeVisible(dashboard.CloudID);

  // Step 4: Verify Client Name
  await util.assert.toBeVisible(dashboard.ClientName);

  // Step 5: Verify Map Section
  await util.assert.toBeVisible(dashboard.map);

  // Step 6: Verify Locations Section
  await util.assert.toBeVisible(dashboard.locationsText);
  await util.assert.toBeVisible(dashboard.locationIcon);

  //Step 7: Verify Total Location Count
  //await util.assert.toBeVisible(dashboard.totalLocationCount);

  const locationCount = await dashboard.TotalLocationCount();
  console.log("Total Location Count:", locationCount);

  // Step 8: Verify Total Players Section
  await util.assert.toBeVisible(dashboard.totalPlayersText);
  await util.assert.toBeVisible(dashboard.totalPlayersIcon);

  // Step 9: Verify Total Screens Count
  await util.assert.toBeVisible(dashboard.totalScreensCount);

  // Step 10: Verify Online Screens Section
  await util.assert.toBeVisible(dashboard.onlineScreensCount);
  await util.assert.toBeVisible(dashboard.onlineScreenIcon);

  // Step 11: Verify Add Player Button
  await util.assert.toBeVisible(dashboard.addPlayerButton);

  // Step 12: Verify Add Campaign Button
  await util.assert.toBeVisible(dashboard.addCampaignButton);

  // Step 13: Verify Notification Icon
  await util.assert.toBeVisible(dashboard.notificationIcon);

  // Step 14: Verify Calendar Icon
  await util.assert.toBeVisible(dashboard.calendar.icon);

});
