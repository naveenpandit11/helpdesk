const natural = require('natural');
const classifier = new natural.BayesClassifier();

// Train the classifier with sample data
classifier.addDocument('internet not working', 'Network');
classifier.addDocument('wifi connection issue', 'Network');
classifier.addDocument('cannot access website', 'Network');
classifier.addDocument('router problem', 'Network');

classifier.addDocument('software not installing', 'Software');
classifier.addDocument('application crashing', 'Software');
classifier.addDocument('program not opening', 'Software');
classifier.addDocument('update failed', 'Software');

classifier.addDocument('computer not starting', 'Hardware');
classifier.addDocument('keyboard not working', 'Hardware');
classifier.addDocument('monitor black screen', 'Hardware');
classifier.addDocument('printer not printing', 'Hardware');

classifier.addDocument('password reset', 'Other');
classifier.addDocument('account locked', 'Other');
classifier.addDocument('general inquiry', 'Other');

classifier.train();

// Function to classify category
function classifyCategory(text) {
  return classifier.classify(text);
}

// Simple priority classification based on keywords
function classifyPriority(text) {
  const urgentWords = ['urgent', 'emergency', 'critical', 'down', 'broken', 'not working'];
  const highWords = ['error', 'fail', 'cannot', 'issue', 'problem'];
  const textLower = text.toLowerCase();

  if (urgentWords.some(word => textLower.includes(word))) {
    return 'High';
  } else if (highWords.some(word => textLower.includes(word))) {
    return 'Medium';
  } else {
    return 'Low';
  }
}

module.exports = { classifyCategory, classifyPriority };
