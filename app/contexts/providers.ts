import AlertProvider from "./Alert/AlertContexProvider";
import { CopyAlertContexProvider } from "./CopyAlert";
import DesignSamplesContextProvider from "./DesignSamplesContext";
import DownloadsContextProvider from "./DownloadsContext";
import FavouriteContextProvider from "./favourite/FavouriteContextProvider";
import GoogleOAuthProviderWrapper from "./google-provider/OauthGoogleProvider";
import NotificationContextProvider from "./notifications/NotificationContextProvider";
import OrdersContextProvider from "./OrdersContext";
import SidebarContextProvider from "./SidebarContext";

export const contextProviders = [
    GoogleOAuthProviderWrapper,
    DownloadsContextProvider,
    FavouriteContextProvider,
    DesignSamplesContextProvider,
    OrdersContextProvider,
    SidebarContextProvider,
    NotificationContextProvider,
    AlertProvider,
    CopyAlertContexProvider
]