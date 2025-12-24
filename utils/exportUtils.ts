import { CaseStudy } from '../types';

export const exportToJSON = (data: any, filename: string) => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href", dataStr);
  downloadAnchorNode.setAttribute("download", filename + ".json");
  document.body.appendChild(downloadAnchorNode);
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
};

export const generatePDFReport = (studies: CaseStudy[], title: string = "Cyberotic - Sextortion Detection Report") => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const styles = `
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1e293b; padding: 40px; max-width: 800px; mx-auto; }
    h1 { color: #10b981; border-bottom: 3px solid #10b981; padding-bottom: 15px; margin-bottom: 20px; font-size: 24px; }
    .report-meta { margin-bottom: 40px; color: #64748b; font-size: 0.9em; border-left: 4px solid #cbd5e1; padding-left: 15px; }
    .case-study { border: 1px solid #e2e8f0; margin-bottom: 30px; border-radius: 12px; overflow: hidden; page-break-inside: avoid; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    .header { display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 15px 20px; border-bottom: 1px solid #e2e8f0; }
    .case-id { font-weight: bold; color: #334155; }
    .risk-badge { padding: 4px 10px; border-radius: 9999px; font-size: 0.8em; font-weight: bold; text-transform: uppercase; letter-spacing: 0.05em; }
    .risk-critical { background: #fee2e2; color: #991b1b; }
    .risk-high { background: #ffedd5; color: #9a3412; }
    .risk-medium { background: #fef9c3; color: #854d0e; }
    .risk-low { background: #d1fae5; color: #065f46; }
    
    .body { padding: 20px; }
    .section { margin-bottom: 20px; }
    .section:last-child { margin-bottom: 0; }
    .section-title { font-weight: 700; font-size: 0.85em; color: #64748b; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.05em; }
    .content-box { background: #f1f5f9; padding: 15px; border-radius: 8px; font-family: 'Courier New', Courier, monospace; white-space: pre-wrap; font-size: 0.9em; color: #334155; border: 1px solid #e2e8f0; }
    .patterns { display: flex; flex-wrap: gap; gap: 8px; }
    .pattern-tag { background: #e2e8f0; padding: 4px 10px; border-radius: 4px; font-size: 0.85em; color: #475569; font-weight: 500; }
    
    .explanation { line-height: 1.6; color: #334155; }
    ul { margin: 5px 0; padding-left: 20px; color: #334155; }
    li { margin-bottom: 5px; }
    
    .footer { margin-top: 50px; text-align: center; font-size: 0.8em; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 20px; }
  `;

  const getRiskClass = (score: number) => {
    if (score >= 80) return 'risk-critical';
    if (score >= 50) return 'risk-high';
    if (score >= 20) return 'risk-medium';
    return 'risk-low';
  };

  const content = studies.map((study, index) => `
    <div class="case-study">
      <div class="header">
        <div class="case-id">Case #${index + 1} &middot; ${new Date(study.date).toLocaleDateString()}</div>
        <div class="risk-badge ${getRiskClass(study.riskScore)}">Risk: ${study.riskScore}/100</div>
      </div>
      
      <div class="body">
        <div class="section">
          <div class="section-title">Analyzed Content</div>
          <div class="content-box">${study.inputText}</div>
        </div>
        
        <div class="section">
          <div class="section-title">Detected Patterns</div>
          <div class="patterns">
            ${study.patterns.map(p => `<span class="pattern-tag">${p}</span>`).join('')}
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">Analysis & Explanation</div>
          <div class="explanation">${study.result.explanation}</div>
        </div>
        
        <div class="section">
          <div class="section-title">Recommended Actions</div>
          <ul>
            ${study.result.recommendedActions.map(action => `<li>${action}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  `).join('');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Cyberotic Report</title>
        <style>${styles}</style>
      </head>
      <body>
        <h1>${title}</h1>
        <div class="report-meta">
          <strong>Generated:</strong> ${new Date().toLocaleString()}<br/>
          <strong>Total Cases:</strong> ${studies.length}<br/>
          <strong>Source:</strong> Cyberotic Sextortion Pattern Detector
        </div>
        
        ${content}
        
        <div class="footer">
          &copy; ${new Date().getFullYear()} Cyberotic. Confidential & Private.
        </div>
        
        <script>
          window.onload = () => { setTimeout(() => window.print(), 500); };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};