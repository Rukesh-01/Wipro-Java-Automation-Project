import Page from '../components/Page.jsx'
import DataTable from '../components/DataTable.jsx'
export default function Reports() {
  return (
    <Page title="Reports" note="Extent reports are added in Phase 6.">
      <DataTable title="Reports" columns={['Suite','Date','Summary','Failed tests','Screenshots','Logs','HTML report']} empty="No reports yet" />
    </Page>
  )
}
