import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import MeowLoader from "./components/layout/MeowLoader"
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

const Home = lazy(() => import("./pages/Home/HomePage"));
const About = lazy(() => import("./pages/Home/AboutPage"));

const NotMatch = lazy(() => import("./pages/Errors/NotFoundPage"));
const Login = lazy(() => import("./pages/Auth/LoginPage"));
const Register = lazy(() => import("./pages/Auth/RegisterPage"));
const Profile = lazy(() => import("./pages/Profile/ProfilePage"));
const MyPets = lazy(() => import("./pages/MyPets/MyPetsPage"));
const PetProfilePage = lazy(() => import("./pages/MyPets/PetProfilePage"));
const AddEditPetPage = lazy(() => import("./pages/MyPets/AddEditPetPage"));

const Adoption = lazy(() => import("./pages/Adoption/AdoptionListPage"));
const PetDetails = lazy(() => import("./pages/Adoption/PetDetailsPage"));
const RequestAdoption = lazy(() => import("./pages/Adoption/MyAdoptionRequestsPage"));
const Contact = lazy(() => import("./pages/Home/Contact"));
const FavoritesPage = lazy(() => import("./pages/Profile/Favorite"));

const AccommodationList = lazy(() => import("./pages/Accommodation/AccommodationListPage"),);
const AccommodationDetails = lazy(() => import("./pages/Accommodation/AccommodationDetailsPage"),);
const BookingPage = lazy(() => import("./pages/Accommodation/BookingPage"));
const MyBookings = lazy(() => import("./pages/Accommodation/MyBookingsPage"));
const BookingDetails = lazy(() => import("./pages/Accommodation/BookingDetailsPage"),);


function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <Suspense fallback={<MeowLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/adoption" element={<Adoption />} />
            <Route path="/PetDetails/:id" element={<PetDetails />} />
            <Route path="/adoptionPet/:id" element={<Home />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/requestAdoption" element={<RequestAdoption />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/*" element={<NotMatch />} />
            <Route path="/my-pets" element={<MyPets />} />
            <Route path="/my-pets/:id" element={<PetProfilePage />} />
            <Route path="/my-pets/:id/edit" element={<AddEditPetPage />} />
            <Route path="/my-pets/new" element={<AddEditPetPage />} />

            <Route path="/accommodation" element={<AccommodationList />} />
            <Route
              path="/accommodation/:id"
              element={<AccommodationDetails />}
            />
            <Route path="/accommodation/:id/book" element={<BookingPage />} />

            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/my-bookings/:id" element={<BookingDetails />} />
          </Routes>
          
        </Suspense>

        <Footer />
      </div>
    </>
  );
}

export default App;
