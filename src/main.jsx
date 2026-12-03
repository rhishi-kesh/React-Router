import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import {
  createContactAction,
  deleteContactAction,
  editContactAction,
  updateContactFavoriteAction,
} from "./actions/contactActions.js";
import Contacts from "./Contacts.jsx";
import EditContact from "./editContact.jsx";
import ErrorPage from "./Error";
import Index from "./Index";
import "./index.css";
import {
  getContactLoader,
  getContactsLoader,
} from "./loaders/contactLoader.js";
import Root from "./Root";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route
      path="/"
      element={<Root />}
      loader={getContactsLoader}
      action={createContactAction}
      errorElement={<ErrorPage />}
    >
      <Route errorElement={<ErrorPage />}>
        <Route index element={<Index />} />
        <Route
          path="contacts/:contactId"
          element={<Contacts />}
          loader={getContactLoader}
          action={updateContactFavoriteAction}
        />
        <Route
          path="contacts/:contactId/edit"
          element={<EditContact />}
          loader={getContactLoader}
          action={editContactAction}
        />
        <Route
          path="contacts/:contactId/destroy"
          action={deleteContactAction}
        />
      </Route>
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
