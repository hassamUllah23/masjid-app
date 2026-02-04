import React, { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {

  Select,
  Form as AntForm,
  Space,
  Card,
  Row,
  Col,
  Checkbox,
  Divider,
  message,
} from "antd";
import { LoadingOutlined, ClockCircleOutlined, PictureOutlined } from "@ant-design/icons";
import CustomButton from "./CustomButton";
import CustomInput from "./CustomInput";
import TimeInput from "./TimeInput";
import GoogleMapComponent from "./GoogleMapComponent";
import MosqueImageGallery from "./MosqueImageGallery";
import type { MosqueImage } from "../types/types.utils";
import { CitiesEnum, SectsEnum } from "../types/enums.utils";

interface Facilities {
  [key: string]: boolean;
}

interface Location {
  lat: number;
  lng: number;
}

interface FormValues {
  name: string;
  address: string;
  city: CitiesEnum;
  jummaTime: number;
  fajarTime: number;
  zoharTime: number;
  asarTime: number;
  maghribTime: number;
  ishaTime: number;
  sect?: SectsEnum;
  facilities: Facilities;
  location?: Location;
  images: MosqueImage[];
}

const facilities = [
  { id: 'femaleSection', label: 'Female Section' },
  { id: 'carParking', label: 'Car Parking' },
  { id: 'madrassah', label: 'Madrassah' },
  { id: 'hotWater', label: 'Hot Water' },
  { id: 'wheelchair', label: 'Wheelchair Access' },
  { id: 'airConditioner', label: 'Air Conditioner' },
  { id: 'waterDispenser', label: 'Water Dispenser' },
  { id: 'nikkahKhwan', label: 'Nikkah Khwan' },
  { id: 'library', label: 'Islamic Library' },
  { id: 'wuduArea', label: 'Separate Wudu Area' },
  { id: 'shoesRack', label: 'Shoes Rack' },
  { id: 'generator', label: 'Generator Backup' },
];

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Required"),
  address: Yup.string().required("Required"),
  city: Yup.string().required("Required"),
  jummaTime: Yup.string().required("Required"),
  fajarTime: Yup.string().required("Required"),
  zoharTime: Yup.string().required("Required"),
  asarTime: Yup.string().required("Required"),
  maghribTime: Yup.string().required("Required"),
  ishaTime: Yup.string().required("Required"),
  sect: Yup.string(),
  facilities: Yup.object().shape(
    facilities.reduce((acc, facility) => ({
      ...acc,
      [facility.id]: Yup.boolean()
    }), {})
  ),
  location: Yup.object().shape({
    lat: Yup.number().required("Location is required"),
    lng: Yup.number().required("Location is required")
  }).required("Please select mosque location on the map"),
  images: Yup.array().of(
    Yup.object().shape({
      id: Yup.string().required(),
      url: Yup.string().required(),
      isCover: Yup.boolean().required()
    })
  )
});

const sects = Object.values(SectsEnum).map(sect => ({
  value: sect,
  label: sect
}));

interface MosqueRegistrationFormProps {
  initialData?: FormValues;
  onSubmit?: (values: FormValues) => Promise<void>;
  submitButtonText?: string;
  isEditMode?: boolean;
}

const FormContent: React.FC<{
  errors: any;
  touched: any;
  setFieldValue: (field: string, value: any) => void;
  values: any;
  isSubmitting: boolean;
  submitButtonText: string;
}> = ({ errors, touched, setFieldValue, values, isSubmitting, submitButtonText }) => (
  <Form>
    <Space direction="vertical" style={{ width: "100%" }} size="large">
      <CustomInput
        label="Mosque Name"
        placeholder="Enter mosque name"
        disabled={isSubmitting}
        onChange={(e) => setFieldValue("name", e.target.value)}
        error={errors.name}
        touched={touched.name}
        required
      />

      <div>
        <CustomInput
          label="Address"
          placeholder="Enter complete address"
          disabled={isSubmitting}
          onChange={(e) => setFieldValue("address", e.target.value)}
          error={errors.address}
          touched={touched.address}
          required
          isTextArea
        />
        <div style={{ marginTop: '16px' }}>
          <label
            style={{
              fontWeight: "600",
              fontSize: "14px",
              color: "#1f1f1f",
              display: 'block',
              marginBottom: '8px'
            }}
          >
            Location on Map <span style={{ color: '#ff4d4f' }}>*</span>
          </label>
          <div style={{ border: errors.location && touched.location ? '1px solid #ff4d4f' : '1px solid #d9d9d9', borderRadius: '8px', overflow: 'hidden' }}>
            <GoogleMapComponent
              location={values.location}
              onLocationChange={(location) => setFieldValue("location", location)}
              isEditable={!isSubmitting}
            />
          </div>
          {errors.location && touched.location && (
            <div style={{ color: '#ff4d4f', fontSize: '14px', marginTop: '4px' }}>
              {typeof errors.location === 'string' ? errors.location : 'Please select a location on the map'}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label style={{ fontWeight: "600", fontSize: "14px", color: "#1f1f1f" }}>
          City <span style={{ color: '#ff4d4f' }}>*</span>
        </label>
        <Select
          placeholder="Select city"
          disabled={isSubmitting}
          onChange={(value) => setFieldValue("city", value)}
          value={values.city}
          status={errors.city && touched.city ? "error" : undefined}
          options={Object.values(CitiesEnum).map(city => ({
            label: city,
            value: city
          }))}
          style={{ width: "100%" }}
        />
        {errors.city && touched.city && (
          <div style={{ color: '#ff4d4f', fontSize: '14px' }}>
            {errors.city}
          </div>
        )}
      </div>

      <div>
        <Divider orientation="left">
          <Space>
            <PictureOutlined />
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Mosque Images</h3>
          </Space>
        </Divider>
        <div style={{ marginTop: '16px' }}>
          <MosqueImageGallery
            images={values.images}
            onImagesChange={(newImages) => setFieldValue("images", newImages)}
          />
        </div>
      </div>

      <div>
        <Divider orientation="left">
          <Space>
            <ClockCircleOutlined />
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Prayer Times</h3>
          </Space>
        </Divider>
        <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Jumma"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.jummaTime}
              touched={touched.jummaTime}
              required
              onChange={(value) => setFieldValue("jummaTime", value)}
            />
          </Col>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Fajar"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.fajarTime}
              touched={touched.fajarTime}
              required
              onChange={(value) => setFieldValue("fajarTime", value)}
            />
          </Col>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Zohar"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.zoharTime}
              touched={touched.zoharTime}
              required
              onChange={(value) => setFieldValue("zoharTime", value)}
            />
          </Col>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Asar"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.asarTime}
              touched={touched.asarTime}
              required
              onChange={(value) => setFieldValue("asarTime", value)}
            />
          </Col>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Maghrib"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.maghribTime}
              touched={touched.maghribTime}
              required
              onChange={(value) => setFieldValue("maghribTime", value)}
            />
          </Col>
          <Col xs={24} sm={12}>
            <TimeInput
              label="Isha"
              placeholder="Select time"
              disabled={isSubmitting}
              error={errors.ishaTime}
              touched={touched.ishaTime}
              required
              onChange={(value) => setFieldValue("ishaTime", value)}
            />
          </Col>
        </Row>
      </div>

      <div
        style={{ display: "flex", flexDirection: "column", gap: "8px" }}
      >
        <label
          style={{
            fontWeight: "600",
            fontSize: "14px",
            color: "#1f1f1f",
          }}
        >
          Sect
        </label>
        <AntForm.Item
          validateStatus={errors.sect && touched.sect ? "error" : ""}
          help={touched.sect && errors.sect ? "Required" : undefined}
          style={{ margin: 0, width: "100%" }}
        >
          <Select
            placeholder="Select sect (Optional)"
            options={sects}
            disabled={isSubmitting}
            onChange={(value) => setFieldValue("sect", value)}
            style={{ width: "100%" }}
          />
        </AntForm.Item>
      </div>

      <div>
        <Divider orientation="left">
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600 }}>Facilities</h3>
        </Divider>
        <Row gutter={[24, 16]} style={{ marginTop: '16px' }}>
          {facilities.map((facility) => (
            <Col xs={24} sm={12} md={8} key={facility.id}>
              <Checkbox
                disabled={isSubmitting}
                checked={values.facilities[facility.id]}
                onChange={(e) => 
                  setFieldValue(`facilities.${facility.id}`, e.target.checked)
                }
              >
                {facility.label}
              </Checkbox>
            </Col>
          ))}
        </Row>
      </div>

      <CustomButton
        htmlType="submit"
        disabled={isSubmitting}
        fullWidth
      >
        {isSubmitting ? (
          <>
            <LoadingOutlined /> Submitting...
          </>
        ) : (
          submitButtonText
        )}
      </CustomButton>
    </Space>
  </Form>
);

const MosqueRegistrationForm: React.FC<MosqueRegistrationFormProps> = ({
  initialData,
  onSubmit,
  submitButtonText = "Submit",
  isEditMode = false,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultInitialValues: FormValues = {
    name: "",
    address: "",
    city: CitiesEnum.KARACHI,
    jummaTime: 0,
    fajarTime: 0,
    zoharTime: 0,
    asarTime: 0,
    maghribTime: 0,
    ishaTime: 0,
    sect: undefined,
    facilities: facilities.reduce((acc, facility) => ({
      ...acc,
      [facility.id]: false
    }), {}),
    location: undefined,
    images: []
  };

  const finalInitialValues = initialData || defaultInitialValues;

  const handleSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    try {
      // Ensure at least one image is marked as cover
      if (values.images.length > 0 && !values.images.some(img => img.isCover)) {
        values.images[0].isCover = true;
      }

      if (onSubmit) {
        await onSubmit(values);
      } else {
        // Default behavior
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Form submitted:", values);
        message.success("Mosque registered successfully!");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      message.error("Failed to register mosque. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    isEditMode ? (
      <div>
        <Formik
          initialValues={finalInitialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <FormContent
              errors={errors}
              touched={touched}
              setFieldValue={setFieldValue}
              values={values}
              isSubmitting={isSubmitting}
              submitButtonText={submitButtonText}
            />
          )}
        </Formik>
      </div>
    ) : (
      <Card
        title="Register Mosque"
        style={{ maxWidth: 800, margin: "0 auto", marginTop: 20 }}
      >
        <Formik
          initialValues={finalInitialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <FormContent
              errors={errors}
              touched={touched}
              setFieldValue={setFieldValue}
              values={values}
              isSubmitting={isSubmitting}
              submitButtonText={submitButtonText}
            />
          )}
        </Formik>
      </Card>
    )
  );
};

export default MosqueRegistrationForm;