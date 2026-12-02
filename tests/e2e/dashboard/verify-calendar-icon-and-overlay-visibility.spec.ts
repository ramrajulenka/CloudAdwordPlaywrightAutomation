
import { test } from "../../fixtures/test-fixtures";

test("Verify Calendar Icon and Overlay Visibility", async ({ dashboard, util }) => {

  //Launch the Dashboard
  await dashboard.launchDashboard();

  //Verify Calendar Icon Visibility
  await util.assert.toBeVisible(dashboard.calendar.icon);

  //Click the Calendar Icon
  await util.action.clickElement(dashboard.calendar.icon);

  //Verify Calendar Overlay Visibility
  await util.assert.toBeVisible(dashboard.calendar.overlay);

});
