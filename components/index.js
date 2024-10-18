import ScreenHeaderBtn from "./common/header/ScreenHeaderBtn";

// home screen
import Welcome from "./home/welcome/Welcome";
import DailyMeditation from "./home/nearby/DailyMeditation";
import PopularMeditation from "./home/popular/PopularMeditation";

// job details screen
import Company from "./meditationdetails/company/Company";
import { default as JobTabs } from "./meditationdetails/tabs/Tabs";
import { default as JobAbout } from "./meditationdetails/about/About";
import { default as JobFooter } from "./meditationdetails/footer/Footer";
import Specifics from "./meditationdetails/specifics/Specifics";

// common
import DailyMeditationCard from "./common/cards/nearby/DailyMeditationCard";

// setting
import SettingHeader from "./settings/settings-header/SettingHeader";
import List from "./settings/list/List";
import AllFavourites from "./settings/favourites/AllFavourites";
import Reminder from "./settings/reminder/Reminder";
import Form from "./login/form/Form";

export {
  ScreenHeaderBtn,
  Welcome,
  DailyMeditation,
  PopularMeditation,
  Company,
  JobTabs,
  JobAbout,
  JobFooter,
  Specifics,
  DailyMeditationCard as NearbyJobCard,
  SettingHeader,
  List,
  AllFavourites,
  Reminder,
  Form,
};
