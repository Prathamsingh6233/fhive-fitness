import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type ChatMessage = {
    isUser : Bool;
    message : Text;
    timestamp : Nat;
  };

  type DemoRequest = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
    timestamp : Nat;
  };

  let chatHistoryMap = Map.empty<Nat, List.List<ChatMessage>>();
  let demoRequests = List.empty<DemoRequest>();

  // Pre-programmed responses with prioritized keywords
  let responses = List.fromArray([
    (
      "Market Analysis: The current real estate market is stable with moderate price growth.",
      ["market trend", "analysis", "market insight", "market conditions", "current market"],
    ),
    (
      "Property Valuation: Location, size, and condition are key factors in property pricing.",
      ["property value", "valuation", "price analysis", "property worth", "how much is my property"],
    ),
    (
      "Investment Advice: Diversifying investments across property types is recommended.",
      ["investment strategy", "advice", "rental", "flipping", "where to invest", "investment tips"],
    ),
    (
      "Buyer Tips: Secure financing before starting your property search.",
      ["buyer tip", "first-time buyer", "home purchase", "buying advice", "house hunt"],
    ),
    (
      "Seller Tips: Stage your property and use professional photography to attract buyers.",
      ["seller tip", "selling advice", "list property", "sell home", "how to sell"],
    ),
    (
      "Marketing Strategies: Use online platforms and social media for effective property marketing.",
      ["marketing", "advertising", "promote listing", "real estate marketing", "listing promotion"],
    ),
    (
      "Default Response: I'm not sure how to answer that. Please provide more details.",
      ["default"],
    ),
  ]);

  public shared ({ caller }) func sendMessage(
    sessionId : Nat,
    message : Text,
  ) : async { response : Text; timestamp : Nat } {
    let currentTime = 0;

    let chatMessage : ChatMessage = {
      isUser = true;
      message;
      timestamp = currentTime;
    };

    // Store user message
    let existingMessages = switch (chatHistoryMap.get(sessionId)) {
      case (null) { List.empty<ChatMessage>() };
      case (?messages) { messages };
    };
    existingMessages.add(chatMessage);
    chatHistoryMap.add(sessionId, existingMessages);

    // Find best response
    let response = findBestResponse(message, responses);

    let aiMessage : ChatMessage = {
      isUser = false;
      message = response;
      timestamp = currentTime;
    };
    existingMessages.add(aiMessage);

    {
      response;
      timestamp = currentTime;
    };
  };

  func findBestResponse(userMessage : Text, responses : List.List<(
    Text,
    [Text],
  )>) : Text {
    let lowerMessage = userMessage.toLower();
    let iter = responses.values();

    switch (iter.find(func((_, keywords)) { if (keywords.size() > 1) { keywords.values().find(func(keyword) { lowerMessage.contains(#text keyword) }) != null } else { false } })) {
      case (null) { "Sorry, I didn't understand your question. Could you please rephrase?" };
      case (?response) { response.0 };
    };
  };

  public shared ({ caller }) func submitDemoRequest(
    name : Text,
    email : Text,
    company : Text,
    message : Text,
  ) : async Bool {
    let timestamp = 0;
    let demoRequest : DemoRequest = {
      name;
      email;
      company;
      message;
      timestamp;
    };
    demoRequests.add(demoRequest);
    true;
  };

  public query ({ caller }) func getChatHistory(sessionId : Nat) : async [ChatMessage] {
    switch (chatHistoryMap.get(sessionId)) {
      case (null) { [] };
      case (?messages) { messages.toArray() };
    };
  };

  public query ({ caller }) func getDemoRequests() : async [DemoRequest] {
    demoRequests.toArray();
  };
};
