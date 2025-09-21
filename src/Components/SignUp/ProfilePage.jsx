import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile, addAddress, updateAddress, deleteAddress } from "../../redux/userSlice";
import { toast } from "react-toastify";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);

  // Local state for profile
  const [profileData, setProfileData] = useState({
    name: "",
    mobile: "",
  });

  // Local state for new/edit address
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [editIndex, setEditIndex] = useState(-1);

  // Initialize profile data when currentUser changes
  useEffect(() => {
    if (currentUser) {
      setProfileData({
        name: currentUser.name || "",
        mobile: currentUser.mobile || "",
      });
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please login to access your profile.</p>
      </div>
    );
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const saveProfile = () => {
    if (!profileData.name || !profileData.mobile) {
      toast.error("Please fill all profile details");
      return;
    }
    dispatch(updateProfile(profileData));
    toast.success("Profile updated successfully");
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setNewAddress((prev) => ({ ...prev, [name]: value }));
  };

  const saveAddress = () => {
    const { name, phone, street, city, state, pincode } = newAddress;
    console.log("Saving address:", newAddress);

    if (!name || !phone || !street || !city || !state || !pincode) {
      toast.error("Please fill all address fields");
      return;
    }

    if (editIndex >= 0) {
      dispatch(updateAddress({ index: editIndex, address: newAddress }));
      toast.success("Address updated successfully");
      setEditIndex(-1);
    } else {
      dispatch(addAddress(newAddress));
      toast.success("Address added successfully");
    }

    // Reset form after save
    setNewAddress({
      name: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    });
  };

  const editAddress = (index) => {
    setEditIndex(index);
    setNewAddress(currentUser.addresses[index]);
  };

  const removeAddress = (index) => {
    dispatch(deleteAddress(index));
    toast.success("Address removed successfully");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Your Profile</h1>

      {/* Profile Details */}
      <div className="bg-white p-4 rounded-lg shadow mb-8">
        <h2 className="font-semibold mb-4">Profile Details</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleProfileChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email (read-only)</label>
            <input
              type="email"
              value={currentUser.email}
              readOnly
              className="w-full border rounded px-3 py-2 bg-gray-100 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Mobile</label>
            <input
              type="text"
              name="mobile"
              value={profileData.mobile}
              onChange={handleProfileChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
          <button
            onClick={saveProfile}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
          >
            Save Profile
          </button>
        </div>
      </div>

      {/* Delivery Addresses */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-4">Delivery Addresses</h2>
        <div className="space-y-4">
          {(!currentUser.addresses || currentUser.addresses.length === 0) && (
            <p className="text-gray-500">No addresses added yet.</p>
          )}
          {currentUser.addresses?.map((addr, index) => (
            <div key={index} className="border p-3 rounded flex justify-between items-start">
              <div>
                <p className="font-medium">{addr.name}</p>
                <p>{addr.phone}</p>
                <p>
                  {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
                </p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => editAddress(index)}
                  className="px-2 py-1 bg-gray-200 hover:bg-gray-300 text-sm rounded w-full"
                >
                  Edit
                </button>
                <button
                  onClick={() => removeAddress(index)}
                  className="px-2 py-1 bg-red-200 hover:bg-red-300 text-sm rounded w-full"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* Add / Edit Address Form */}
          <div className="border p-3 rounded">
            <h3 className="font-medium mb-2">{editIndex >= 0 ? "Edit Address" : "Add New Address"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input type="text" name="name" value={newAddress.name} onChange={handleAddressChange} placeholder="Name" className="border rounded px-2 py-1" />
              <input type="text" name="phone" value={newAddress.phone} onChange={handleAddressChange} placeholder="Phone" className="border rounded px-2 py-1" />
              <input type="text" name="street" value={newAddress.street} onChange={handleAddressChange} placeholder="Street" className="border rounded px-2 py-1 col-span-2" />
              <input type="text" name="city" value={newAddress.city} onChange={handleAddressChange} placeholder="City" className="border rounded px-2 py-1" />
              <input type="text" name="state" value={newAddress.state} onChange={handleAddressChange} placeholder="State" className="border rounded px-2 py-1" />
              <input type="text" name="pincode" value={newAddress.pincode} onChange={handleAddressChange} placeholder="Pincode" className="border rounded px-2 py-1" />
            </div>
            <button
              onClick={saveAddress}
              className="mt-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
            >
              {editIndex >= 0 ? "Update Address" : "Add Address"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
