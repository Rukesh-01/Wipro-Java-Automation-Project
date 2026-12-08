import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function TestData() {
  return (
    <Page title="Test Data" note="Excel data-driven testing is added in Phase 6. Credentials are never shown.">
      <DataTable title="Data files and configuration" columns={['File','Environment','Rows','Data-driven status']} empty="No test data loaded" />
    </Page>
  )
}
