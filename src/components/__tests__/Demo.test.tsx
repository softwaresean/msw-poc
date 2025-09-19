import { render, screen } from '@testing-library/react'
import { OldWayExample } from '../OldWayExample'

// Simple test to verify components render without errors
describe('MSW Demo Components', () => {
  it('renders the old way example component', () => {
    render(<OldWayExample />)

    // Should show the main heading
    expect(screen.getByText('❌ Old Way (with conditional logic)')).toBeInTheDocument()
  })

  it('shows the problems with the old approach', () => {
    render(<OldWayExample />)

    // Should show the problems section
    expect(screen.getByText('Problems with this approach:')).toBeInTheDocument()
    expect(screen.getByText('Conditional logic scattered throughout components')).toBeInTheDocument()
  })
})