import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function MobileTesting() {
  return (
    <Page title="Mobile Testing" note="Sauce Labs Android demo app with Appium, added in Phase 5.">
      <DataTable title="Environment" columns={['Android device','Appium server','Device name','Application']} rows={[['Not checked','Not checked','Not configured','Not checked']]} />
      <button className="btn" disabled>Run mobile tests (available after Phase 7)</button>
      <DataTable title="Scenarios and results" columns={['Scenario','Status','Duration','Result']} empty="No scenarios yet" />
    </Page>
  )
}
