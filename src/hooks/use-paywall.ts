import { useEffect, useState } from "react";
import Purchases, {
  PurchasesPackage,
  PurchasesOffering,
} from "react-native-purchases";

function usePaywall(offeringIdentifier: string | undefined) {
  const [offering, setOffering] = useState<PurchasesOffering | null>(null);
  const [packages, setPackages] = useState<PurchasesPackage[]>([]);

  useEffect(() => {
    const fetchOfferings = async () => {
      try {
        const offerings = await Purchases.getOfferings();
        if (offeringIdentifier) {
          const offeringBySpecificIdentifier =
            offerings.all[offeringIdentifier];
          setOffering(offeringBySpecificIdentifier);
          setPackages(offeringBySpecificIdentifier.availablePackages);
        } else if (
          offerings.current !== null &&
          offerings.current.availablePackages.length !== 0
        ) {
          const offering = offerings.current;
          setOffering(offering);
          setPackages(offering.availablePackages);
        }
      } catch (e) {}
    };

    fetchOfferings();
  }, []);

  return {
    packages,
    offering,
  };
}

export default usePaywall;
