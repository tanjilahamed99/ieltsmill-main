// One place to import every model from: const { User, FullTest } = require("../models");
module.exports = {
  User: require("./User.model"),
  ListeningTest: require("./ListeningTest.model"),
  ReadingTest: require("./ReadingTest.model"),
  WritingTest: require("./WritingTest.model"),
  FullTest: require("./FullTest.model"),
  TestSeries: require("./TestSeries.model"),
  TestAttempt: require("./TestAttempt.model"),
  ReadingArticle: require("./ReadingArticle.model"),
  WritingArticle: require("./WritingArticle.model"),
  ReadingPracticeSet: require("./ReadingPracticeSet.model"),
  WritingType: require("./WritingType.model"),
  WritingTopic: require("./WritingTopic.model"),
};
