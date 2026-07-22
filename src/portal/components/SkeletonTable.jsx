import React from 'react';

const SkeletonRow = ({ cols = 6 }) => (
  <tr>
    {Array.from({ length: cols }).map((_, i) => (
      <td key={i}>
        <div className="skeleton" style={{ height: 18, width: i === 0 ? 140 : i === cols - 1 ? 80 : 100, borderRadius: 4 }} />
      </td>
    ))}
  </tr>
);

const SkeletonTable = ({ rows = 6, cols = 6 }) => (
  <tbody>
    {Array.from({ length: rows }).map((_, i) => (
      <SkeletonRow key={i} cols={cols} />
    ))}
  </tbody>
);

export const SkeletonCard = ({ height = 80 }) => (
  <div className="skeleton" style={{ height, borderRadius: 8, width: '100%' }} />
);

export default SkeletonTable;
