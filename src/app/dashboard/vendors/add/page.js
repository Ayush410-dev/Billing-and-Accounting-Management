"use client";
import { useState } from "react";
import {
  TextField,
  MenuItem,
  Button,
  Grid,
  FormControlLabel,
  Switch,
  Typography
} from "@mui/material";

export default function AddVendor() {
  const [vendor, setVendor] = useState({
    // Basic Info
    vendorName: "",
    companyName: "",
    email: "",
    mobile: "",
    customerType: "",
    vendorType: "",
    address: "",
    status: true,
    gstNo: "",
    panNo: "",

    // Bank Details
    accountNumber: "",
    bankName: "",
    ifscCode: "",
    branch: "",

    // Contract Terms
    contractStart: "",
    contractEnd: "",
    renewalTerms: "",
    terminationClause: "",

    // Billing Address
    country: "",
    state: "",
    city: "",
    billingAddress: "",
    pinCode: ""
  });

  const handleChange = (e) => {
    setVendor({
      ...vendor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSwitch = (e) => {
    setVendor({
      ...vendor,
      status: e.target.checked,
    });
  };

  const submitVendor = (e) => {
    e.preventDefault();
    console.log("Vendor Added:", vendor);
    alert("Vendor Saved Successfully!");
  };

  return (
    <div className="card">
      <h2>Vendor Details</h2>

      <form onSubmit={submitVendor}>
        <Grid container spacing={2}>

          {/* ================= BASIC INFORMATION ================= */}
          <Grid item xs={12}>
            <Typography variant="h6">Basic Information</Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Vendor Name" name="vendorName"
              value={vendor.vendorName} onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Company Name" name="companyName"
              value={vendor.companyName} onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Email ID" name="email" type="email"
              value={vendor.email} onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Mobile Number" name="mobile"
              value={vendor.mobile} onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField select fullWidth label="Customer Type"
              name="customerType" value={vendor.customerType}
              onChange={handleChange}>
              <MenuItem value="Individual">Individual</MenuItem>
              <MenuItem value="Business">Business</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField select fullWidth label="Vendor Type"
              name="vendorType" value={vendor.vendorType}
              onChange={handleChange}>
              <MenuItem value="Supplier">Supplier</MenuItem>
              <MenuItem value="Distributor">Distributor</MenuItem>
              <MenuItem value="Service Provider">Service Provider</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Business GST No"
              name="gstNo" value={vendor.gstNo}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Business PAN No"
              name="panNo" value={vendor.panNo}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth multiline rows={3}
              label="Address" name="address"
              value={vendor.address} onChange={handleChange} />
          </Grid>

          {/* ================= BANK DETAILS ================= */}
          <Grid item xs={12}>
            <Typography variant="h6">Bank Details</Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Account Number"
              name="accountNumber" value={vendor.accountNumber}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Bank Name"
              name="bankName" value={vendor.bankName}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="IFSC Code"
              name="ifscCode" value={vendor.ifscCode}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Branch"
              name="branch" value={vendor.branch}
              onChange={handleChange} />
          </Grid>

          {/* ================= CONTRACT TERMS ================= */}
          <Grid item xs={12}>
            <Typography variant="h6">Contract Terms</Typography>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth type="date"
              label="Contract Start Date"
              name="contractStart"
              InputLabelProps={{ shrink: true }}
              value={vendor.contractStart}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth type="date"
              label="Contract End Date"
              name="contractEnd"
              InputLabelProps={{ shrink: true }}
              value={vendor.contractEnd}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth multiline rows={2}
              label="Renewal Terms"
              name="renewalTerms"
              value={vendor.renewalTerms}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth multiline rows={2}
              label="Termination Clause"
              name="terminationClause"
              value={vendor.terminationClause}
              onChange={handleChange} />
          </Grid>

          {/* ================= BILLING ADDRESS ================= */}
          <Grid item xs={12}>
            <Typography variant="h6">Billing Address</Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField fullWidth label="Country"
              name="country" value={vendor.country}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField fullWidth label="State"
              name="state" value={vendor.state}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField fullWidth label="City"
              name="city" value={vendor.city}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12}>
            <TextField fullWidth multiline rows={2}
              label="Billing Address"
              name="billingAddress"
              value={vendor.billingAddress}
              onChange={handleChange} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Pin Code"
              name="pinCode" value={vendor.pinCode}
              onChange={handleChange} />
          </Grid>

          {/* ================= STATUS ================= */}
          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Switch
                  checked={vendor.status}
                  onChange={handleSwitch}
                />
              }
              label={vendor.status ? "Active" : "Inactive"}
            />
          </Grid>

          <Grid item xs={12}>
            <Button variant="contained"
              type="submit"
              fullWidth size="large">
              Save Vendor
            </Button>
          </Grid>

        </Grid>
      </form>
    </div>
  );
}