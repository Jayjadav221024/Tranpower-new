import Achievements from './Achievements';
import Applications from './Applications';
import AuthorizedBrands from './AuthorizedBrands';
import ReputedClients from './ReputedClients';
import BrochureDownloadSection from './BrochureDownloadSection';
import Testimonials from './Testimonials';
import HomeBlog from './HomeBlog';
import RfqForm from './RfqForm';
import Feature108Demo from '../ui/demo-feature108';
import ServiceArea from './ServiceArea';
import HomeFaq from './HomeFaq';
import { StepDone } from '../../lib/takeover';

/* Everything on the home page below the product catalogue.

   HomePage loads this module with lazy(), so none of it is in the first
   download: the hero and the catalogue paint from the main bundle, and these
   sections follow a moment later from their own chunk. They are kept together
   in one module on purpose — ten separate lazy() calls would be ten requests
   for a few kilobytes each.

   Several sections are anchor targets (/#quote, /#download-brochure, …), so
   they arrive after the link that points at them has already been followed.
   scrollToHash in utils/scroll.js waits for the target to exist.

   The "Why Choose FRP vs. Steel" comparison (ComparisonTable.jsx) used to sit
   between Achievements and Applications. It was taken off the page at the
   owner's request; the component is still in this folder, unused. */
export default function HomeBelowFold() {
  return (
    <>
      {/* The quote form sits straight after the product catalogue, where a
          visitor who has just found their product can ask for a price. It used
          to be the last section on the page. */}
      <RfqForm />
      <Achievements />
      <Applications />
      <Feature108Demo />
      <AuthorizedBrands />
      <ReputedClients />
      <ServiceArea />
      <BrochureDownloadSection />
      <Testimonials />
      <HomeBlog />
      <HomeFaq />
      <StepDone name="home-lower" />
    </>
  );
}
