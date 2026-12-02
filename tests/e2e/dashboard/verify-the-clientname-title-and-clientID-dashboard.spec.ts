import{test} from "../../fixtures/test-fixtures"
import { testData } from "../../test-data/deshboard-data";


test(
  "Verify Cloud ID , Client Name And Title in the Dashboard",
  async ({util, dashboard }) => {

   //Land on Dashboard
   await dashboard.launchDashboard();

    //Verify Cloud ID in the Dashboard
    await util.assert.toHaveText(
      dashboard.CloudID,
      `Cloud ID : ${testData.Dashboard.CloudID}`
    );

    //Verify Client Name in the Dashboard
    await util.assert.toHaveText(
      dashboard.ClientName,
      `Hi, ${testData.Dashboard.clientName}.`
    );
    //Verify The Dashboard Title
    await util.assert.toHaveText(dashboard.Title,testData.Dashboard.title);
  }
);

