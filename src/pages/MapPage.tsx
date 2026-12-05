import MapView from '../components/map/MapView.tsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.ts'

export default function MapPage() {
  useDocumentTitle()
  return <MapView />
}
