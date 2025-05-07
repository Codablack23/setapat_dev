import AlertProvider from "./Alert/AlertContexProvider";
import DesignSamplesContextProvider from "./DesignSamplesContext";
import DownloadsContextProvider from "./DownloadsContext";
import FavouriteContextProvider from "./favourite/FavouriteContextProvider";
import NotificationContextProvider from "./notifications/NotificationContextProvider";
import OrdersContextProvider from "./OrdersContext";
import SidebarContextProvider from "./SidebarContext";

export const contextProviders = [
    DownloadsContextProvider,
    FavouriteContextProvider,
    DesignSamplesContextProvider,
    OrdersContextProvider,
    SidebarContextProvider,
    NotificationContextProvider,
    AlertProvider
]