function spreadsheetID(url) {
  return [
    url.match(/\/spreadsheets\/d\/(e\/[^/?#]+|[^/?#]+)/)?.[1] ?? url,
    url.match(/[#?&]gid=([0-9]+)/)?.[1] ?? url
  ];
}

var sheetCache = {};
var tCache = {};

async function fetchSheetJSON([sheetId, gid]) {
  sigCheck = "";
  if( !sheetCache[sheetId] ) {
    sheetCache[sheetId] = [];
    tCache[sheetId] = [];
  }
  if( sheetCache[sheetId][gid] ) {
    sigCheck = "&sig:" + sheetCache[sheetId][gid].sig;
  }
  const url = sheetId==gid ? sheetId : `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json${sigCheck}&gid=${gid}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch sheet (${response.status})`);
  }

  const text = await response.text();

  // Strip the "google.visualization.Query.setResponse(" prefix and ");" suffix
  const jsonMatch = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/);
  if (!jsonMatch) {
    throw new Error("Unexpected GViz response format (is the sheet shared/public?)");
  }

  const data = JSON.parse(jsonMatch[1]);
  if( data.status !== 'error' ) {
    sheetCache[sheetId][gid] = data;
    tCache[sheetId][gid] = null;
  }
  return sheetCache[sheetId][gid];
}

async function fetchSheetText([sheetId, gid]) {
  let t = "";
  let rowAt = 0;
  let colAt = 0;
  const j = await fetchSheetJSON([sheetId, gid]);
  if(tCache[sheetId][gid]) return tCache[sheetId][gid];

  while (j.table.rows[rowAt]) {
    const row = j.table.rows[rowAt].c || [];
    while (colAt < row.length) {
      const cellVal = row[colAt]?.v;
      if (cellVal != null) {
        if (t !== "" && t.at(-1) !== "\n") t += "\t";
        t += cellVal;
      }
      colAt++;
    }
    colAt = 0;
    rowAt++;
    t += "\n";
  }
  tCache[sheetId][gid] = t;
  return t;
}
