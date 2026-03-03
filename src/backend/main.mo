import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  public type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    subject : Text;
    message : Text;
  };

  public type Application = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  let inquiries = List.empty<Inquiry>();
  let applications = List.empty<Application>();

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, phone : Text, subject : Text, message : Text) : async () {
    if (name.isEmpty() or email.isEmpty() or subject.isEmpty() or message.isEmpty()) {
      Runtime.trap("Name, email, subject, and message cannot be empty");
    };

    let newInquiry : Inquiry = {
      name;
      email;
      phone;
      subject;
      message;
    };
    inquiries.add(newInquiry);
  };

  public shared ({ caller }) func submitApplication(name : Text, email : Text, phone : Text, message : Text) : async () {
    if (name.isEmpty() or email.isEmpty() or message.isEmpty()) {
      Runtime.trap("Name, email, and message cannot be empty");
    };

    let newApplication : Application = {
      name;
      email;
      phone;
      message;
    };
    applications.add(newApplication);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };

  public query ({ caller }) func getAllApplications() : async [Application] {
    applications.toArray();
  };
};
