
const exporterCSV = document.getElementById('exporterCSV');
const resultat = document.getElementById('resultat');

function effacerResultat() {
    resultat.textContent = '';
    exporterCSV.hidden = true;
    exporterCSV.removeAttribute('href');
}

document.getElementById('investissement').addEventListener('input', effacerResultat);
document.getElementById('revenus').addEventListener('input', effacerResultat);

function calculerROI() {
    effacerResultat();
    let investissement = parseFloat(document.getElementById('investissement').value);
    let revenus = parseFloat(document.getElementById('revenus').value);
    
    const roi = ((revenus - investissement) / investissement) * 100;
    if (!Number.isFinite(roi) || investissement <= 0 || revenus <= 0) {
        alert("Veuillez entrer des valeurs valides pour l'investissement et les revenus.");
        return;
    }

    const pourcentage = roi.toFixed(2);
    let message = `<div><strong>Votre ROI est de ${pourcentage} %</strong></div>`;
    let explanation = "";

    if (roi > 0) {
        explanation = `<div class="explication">Cela signifie que votre investissement a été rentable : non seulement vous avez récupéré votre mise, mais vous avez également généré des bénéfices. <strong>Cela reflète un bon alignement entre votre offre et les attentes de votre clientèle cible.</strong> En plus du retour immédiat, vous avez aussi renforcé votre visibilité, amélioré la reconnaissance de votre marque et ouvert la porte à de futures opportunités commerciales.</div>`;
    } else if (roi === 0) {
        explanation = `<div class="explication">Votre ROI est de 0 %. Vous avez récupéré exactement ce que vous avez investi.</div>`;
    } else {
        explanation = `<div class="explication">Cela signifie que votre investissement n’a pas encore généré de retour financier. Il peut être pertinent de retravailler votre positionnement de marque, votre offre ou encore votre compréhension de la demande client. <strong>Malgré ce résultat vous avez aussi renforcé votre visibilité, amélioré la reconnaissance de votre marque et ouvert la porte à de futures opportunités commerciales.</strong></div>`;
    }

    resultat.innerHTML = message + explanation;

    // Le marqueur UTF-8 permet aux tableurs de reconnaître les accents.
    const csv = '\uFEFFInvestissement,Revenus générés,ROI (%)\r\n'
        + `${investissement},${revenus},${pourcentage}\r\n`;
    exporterCSV.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    exporterCSV.hidden = false;
}
