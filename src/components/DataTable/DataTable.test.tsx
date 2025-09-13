import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import DataTable, { type Column } from './DataTable';

interface TestData {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const testData: TestData[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', status: 'active' },
];

const testColumns: Column<TestData>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'status', title: 'Status', dataIndex: 'status', sortable: true },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(
      <DataTable
        data={testData}
        columns={testColumns}
      />
    );

    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(
      <DataTable
        data={[]}
        columns={testColumns}
        loading={true}
        loadingText="Loading data..."
      />
    );

    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('shows empty state', () => {
    render(
      <DataTable
        data={[]}
        columns={testColumns}
        emptyText="No data available"
      />
    );

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('handles row selection', () => {
    const onRowSelect = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        selectable={true}
        onRowSelect={onRowSelect}
      />
    );

    const checkboxes = screen.getAllByRole('checkbox');
    const firstRowCheckbox = checkboxes[1]; // First checkbox is "select all"

    fireEvent.click(firstRowCheckbox);

    expect(onRowSelect).toHaveBeenCalledWith([testData[0]]);
  });

  it('handles select all', () => {
    const onRowSelect = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        selectable={true}
        onRowSelect={onRowSelect}
      />
    );

    const selectAllCheckbox = screen.getByLabelText('Select all rows');
    fireEvent.click(selectAllCheckbox);

    expect(onRowSelect).toHaveBeenCalledWith(testData);
  });

  it('handles column sorting', () => {
    const onSort = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        onSort={onSort}
      />
    );

    const nameHeader = screen.getByText('Name');
    fireEvent.click(nameHeader);

    expect(onSort).toHaveBeenCalledWith('name', 'asc');
  });

  it('cycles through sort directions', () => {
    const onSort = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        onSort={onSort}
      />
    );

    const nameHeader = screen.getByText('Name');
    
    // First click - ascending
    fireEvent.click(nameHeader);
    expect(onSort).toHaveBeenCalledWith('name', 'asc');
    
    // Second click - descending
    fireEvent.click(nameHeader);
    expect(onSort).toHaveBeenCalledWith('name', 'desc');
    
    // Third click - no sort
    fireEvent.click(nameHeader);
    expect(onSort).toHaveBeenCalledTimes(2); // Should not call onSort for null direction
  });

  it('renders custom cell content', () => {
    const customColumns: Column<TestData>[] = [
      {
        key: 'status',
        title: 'Status',
        dataIndex: 'status',
        render: (value) => (
          <span className={`status-${value}`}>{value.toUpperCase()}</span>
        ),
      },
    ];

    render(
      <DataTable
        data={testData}
        columns={customColumns}
      />
    );

    expect(screen.getByText('ACTIVE')).toBeInTheDocument();
    expect(screen.getByText('INACTIVE')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(
      <DataTable
        data={testData}
        columns={testColumns}
        size="sm"
      />
    );

    let table = screen.getByRole('table');
    expect(table).toHaveClass('text-sm');

    rerender(
      <DataTable
        data={testData}
        columns={testColumns}
        size="lg"
      />
    );

    table = screen.getByRole('table');
    expect(table).toHaveClass('text-lg');
  });

  it('shows striped rows by default', () => {
    render(
      <DataTable
        data={testData}
        columns={testColumns}
      />
    );

    const rows = screen.getAllByRole('row');
    // Check that alternating rows have different background colors
    expect(rows[1]).toHaveClass('bg-white'); // First data row
    expect(rows[2]).toHaveClass('bg-gray-50'); // Second data row (striped)
  });

  it('disables stripes when striped prop is false', () => {
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        striped={false}
      />
    );

    const rows = screen.getAllByRole('row');
    expect(rows[1]).toHaveClass('bg-white');
    expect(rows[2]).toHaveClass('bg-white'); // No alternating colors
  });

  it('handles keyboard navigation for sortable columns', () => {
    const onSort = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        onSort={onSort}
      />
    );

    const nameHeader = screen.getByText('Name');
    nameHeader.focus();
    
    fireEvent.keyDown(nameHeader, { key: 'Enter' });
    expect(onSort).toHaveBeenCalledWith('name', 'asc');
    
    fireEvent.keyDown(nameHeader, { key: ' ' });
    expect(onSort).toHaveBeenCalledWith('name', 'desc');
  });

  it('uses custom row key function', () => {
    const onRowSelect = vi.fn();
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        selectable={true}
        onRowSelect={onRowSelect}
        rowKey={(record) => `custom-${record.id}`}
      />
    );

    const checkboxes = screen.getAllByRole('checkbox');
    const firstRowCheckbox = checkboxes[1];
    
    fireEvent.click(firstRowCheckbox);
    expect(onRowSelect).toHaveBeenCalledWith([testData[0]]);
  });

  it('applies custom className', () => {
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        className="custom-table"
      />
    );

    const container = screen.getByRole('table').closest('div');
    expect(container).toHaveClass('custom-table');
  });

  it('shows correct accessibility attributes', () => {
    render(
      <DataTable
        data={testData}
        columns={testColumns}
        selectable={true}
      />
    );

    const selectAllCheckbox = screen.getByLabelText('Select all rows');
    expect(selectAllCheckbox).toBeInTheDocument();

    const rowCheckboxes = screen.getAllByLabelText(/Select row/);
    expect(rowCheckboxes).toHaveLength(testData.length);

    const sortableHeaders = screen.getAllByRole('button');
    expect(sortableHeaders.length).toBeGreaterThan(0);
  });

  it('handles empty data gracefully', () => {
    render(
      <DataTable
        data={[]}
        columns={testColumns}
      />
    );

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('handles undefined data gracefully', () => {
    render(
      <DataTable
        data={undefined as any}
        columns={testColumns}
      />
    );

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('renders with different column alignments', () => {
    const alignedColumns: Column<TestData>[] = [
      { key: 'name', title: 'Name', dataIndex: 'name', align: 'left' },
      { key: 'email', title: 'Email', dataIndex: 'email', align: 'center' },
      { key: 'status', title: 'Status', dataIndex: 'status', align: 'right' },
    ];

    render(
      <DataTable
        data={testData}
        columns={alignedColumns}
      />
    );

    const headers = screen.getAllByRole('columnheader');
    expect(headers[0]).toHaveClass('text-left');
    expect(headers[1]).toHaveClass('text-center');
    expect(headers[2]).toHaveClass('text-right');
  });
});
