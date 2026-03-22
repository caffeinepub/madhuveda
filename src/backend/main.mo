import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    name : Text;
    description : Text;
    price : Text;
    badge : Text;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : {
      #less;
      #equal;
      #greater;
    } {
      Text.compare(product1.name, product2.name);
    };
  };

  type Inquiry = {
    name : Text;
    email : Text;
    message : Text;
  };

  let products = Map.fromIter<Text, Product>([
    (
      "himalayan_wild_honey",
      {
        name = "Himalayan Wild Honey";
        description = "Harvested by cliff-side beehunters in the Himalayan foothills. Bold, dark, and deeply aromatic. <b>100% raw & unfiltered.</b>";
        price = "\u{20B9}699/500g";
        badge = "Bestseller";
      },
    ),
    (
      "sundarbans_forest_honey",
      {
        name = "Sundarbans Forest Honey";
        description = "Wild honey from the mangrove forests of the Sundarbans. Rare, earthy, with a slight saline finish. <b>Ethically wild-harvested.</b>";
        price = "\u{20B9}849/500g";
        badge = "Rare";
      },
    ),
    (
      "kashmir_acacia_honey",
      {
        name = "Kashmir Acacia Honey";
        description = "Light and crystal-clear honey from the acacia blooms of the Kashmir Valley. Delicate floral sweetness. <b>Cold-extracted, pesticide-free.</b>";
        price = "\u{20B9}999/500g";
        badge = "Premium";
      },
    ),
    (
      "nilgiri_hills_honey",
      {
        name = "Nilgiri Hills Honey";
        description = "From the misty blue hills of Tamil Nadu. Multi-floral with cardamom and coffee blossom notes. <b>Rich in enzymes & antioxidants.</b>";
        price = "\u{20B9}749/500g";
        badge = "New Harvest";
      },
    ),
    (
      "raw_beeswax_comb",
      {
        name = "Raw Beeswax Comb";
        description = "Whole honeycomb chunk from our Bihar apiaries. Eat directly or spread on roti. <b>No additives, no processing.</b>";
        price = "\u{20B9}1,199/250g";
        badge = "Natural";
      },
    ),
    (
      "ajwain_flower_honey",
      {
        name = "Ajwain Flower Honey";
        description = "Rare honey from carom (ajwain) flower blossoms. Warm, herbaceous, revered in Ayurveda for digestive benefits. <b>Limited seasonal harvest.</b>";
        price = "\u{20B9}899/500g";
        badge = "Ayurvedic";
      },
    ),
    (
      "jamun_honey",
      {
        name = "Jamun Blossom Honey";
        description = "Harvested from Indian blackberry (jamun) orchards. Dark amber, fruity, with antioxidant-rich properties. <b>Loved by diabetic-friendly diets.</b>";
        price = "\u{20B9}799/500g";
        badge = "Medicinal";
      },
    ),
  ].values());

  let newsletterSignups = List.empty<Text>();
  let inquiries = List.empty<Inquiry>();

  public query func getProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getProductById(id : Text) : async Product {
    switch (products.get(id)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found: " # id) };
    };
  };

  public shared ({ caller }) func subscribeNewsletter(email : Text) : async Bool {
    if (newsletterSignups.toArray().find(func(e) { e == email }) != null) {
      Runtime.trap("Email address already subscribed to newsletter.");
    };
    newsletterSignups.add(email);
    true;
  };

  public query ({ caller }) func getAllNewsletterEmails() : async [Text] {
    newsletterSignups.toArray();
  };

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, message : Text) : async () {
    inquiries.add({ name; email; message });
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };

  func getElementAtIndex<T>(list : List.List<T>, index : Nat) : T {
    var currentIndex = 0;
    for (element in list.values()) {
      if (currentIndex == index) { return element };
      currentIndex += 1;
    };
    Runtime.trap("Index out of bounds");
  };

  public query ({ caller }) func getInquiryById(id : Nat) : async Inquiry {
    getElementAtIndex<Inquiry>(inquiries, id);
  };
};
