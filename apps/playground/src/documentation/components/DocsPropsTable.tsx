export interface DocsProp {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

interface DocsPropsTableProps {
  props: DocsProp[];
  note?: string;
}

export default function DocsPropsTable({
  props,
  note,
}: DocsPropsTableProps) {
  return (
    <>
      <div className="infinity-doc-table-wrapper">
        <table className="infinity-doc-table">
          <thead>
            <tr>
              <th>Property</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {props.map((prop) => (
              <tr key={prop.name}>
                <td>
                  <code>{prop.name}</code>
                </td>

                <td>
                  <code>{prop.type}</code>
                </td>

                <td>
                  <code>{prop.defaultValue}</code>
                </td>

                <td>{prop.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {note && (
        <p className="infinity-doc-api-note">
          {note}
        </p>
      )}
    </>
  );
}