let contracts = [];

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { payer, payee, amount, dueDate } = req.body;
    const hash = require('crypto').createHash('sha256')
                 .update(`${payer}|${payee}|${amount}|${dueDate}`)
                 .digest('hex');
    const contract = {
      id: contracts.length + 1,
      payer, payee, amount, dueDate,
      hash,
      status: "Committed",
      breachProof: null
    };
    contracts.push(contract);
    res.status(200).json(contract);
  } else if (req.method === 'GET') {
    res.status(200).json(contracts);
  } else {
    res.status(405).send("Method not allowed");
  }
}