import { use, useEffect, useState, useTransition } from "react";
import ErrorMessage from "./ErrorMessage";
import SuccessMessage from "./SuccessMessage";
import Cookies from "js-cookie";
import { NavLink } from "react-router-dom";
import Nav from "./Nav";
import { useNavigate } from "react-router-dom";
// import contry dropdown datas.. js object
import { countryList } from "./utils";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

import { addRecord, readRecords, updateRecord } from "./utility";
import {
  handleChange,
  fillRecord,
  clearFormRecord,
} from "../features/Form/recordSlice";

import {
  addData,
  saveData,
  deleteDataByID,
  deleteDataByMultipleIDs,
  updateDataByID,
} from "../features/Form/saveSlice";

import {
  insertMode,
  updateMode,
  successMode,
  clearMode,
} from "../features/Form/formMode";

import {
  selectionByID,
  selectionByIDs,
} from "../features/Form/recordSelectionSlice";

import { useSelector, useDispatch } from "react-redux";

const Formy = () => {
  const formMode = useSelector((state) => state.formMode);
  const save = useSelector((state) => state.save);
  const record = useSelector((state) => state.record);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // limit to Dob feild by today
  const today = new Date().toISOString().split("T")[0];
  const [_, startTransition] = useTransition();

  // temp hold state and city data in states.
  const [holdStates, setHoldStates] = useState([]);
  const [holdCity, setHoldCity] = useState([]);

  useEffect(() => {
    // change state dynamically
    const State = [];
    record.country != ""
      ? countryList.map((country) => {
          if (country.name == record.country) {
            country.state.map((state) => {
              State.push(state.name);
            });
          }
        })
      : false;

    startTransition(() => {
      setHoldStates(State);
    });

    // change city dynamically
    const City = [];
    record.state != ""
      ? countryList.map((country) => {
          if (country.name == record.country) {
            country.state.map((state) => {
              if (state.name == record.state) {
                City.push(...state.city);
              }
            });
          }
        })
      : false;

    startTransition(() => {
      setHoldCity(City);
    });
  }, [save, record]);

  // useEffect(() => {
  //   if (Cookies.get("save") != []) {
  //     dispatch(saveData(JSON.parse(Cookies.get("save"))));
  //   } else {
  //     console.log("cookies have no data");
  //   }
  // }, []);

  useEffect(() => {
    if (save.length > 0) {
      Cookies.set("save", JSON.stringify(save));
    }
  }, [save]);
  const validatePhone = (val) => {
    let err;
    if (!/^[0-9]{10}$/.test(val)) {
      err = "phone number invalid";
    }
    return err;
  };

  // const validation = Yup.object().shape({
  //   name: Yup.string("must be string").required("name is required"),
  // });

  const registrationSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, "too short")
      .max(29, "big !!")
      .required(" name is required  "),
    dateOfBirth: Yup.date().required(" date of birth is needed"),
    city: Yup.string().required("city needed"),
    state: Yup.string().required("state requied"),
    country: Yup.string().required("country required"),
    gender: Yup.string().required("please select gender mendatory"),
    email: Yup.string().email("Invalid email"),
    address: Yup.string()
      .required("enter adress")
      .min(2, "atleast write 2 chars")
      .max(500, "not more than 500 chars"),
  });
  return (
    <div>
      <Nav />

      <h1>
        {formMode.name == "update"
          ? "Update Form for " + record.name
          : " Registration Page"}{" "}
      </h1>
      {formMode.name == "insert" && formMode.isSuccess ? (
        <SuccessMessage message="Successfully inserted" />
      ) : (
        false
      )}

      <Formik
        initialValues={
          formMode.name == "update"
            ? record
            : {
                name: "",
                dateOfBirth: "",
                city: "",
                state: "",
                country: "",
                hobby: { reading: false, dancing: false },
                gender: "",
                phone: "",
                email: "",
                address: "",
              }
        }
        // enableReinitialize={true}
        validationSchema={registrationSchema}
        onSubmit={(values, { resetForm }) => {
          if (formMode.name == "update") {
            // dispatch(updateDataByID({ id: formMode.id, newRecord: values }));
            try {
              updateRecord(formMode.id, values);

              console.log(" form mode id for update at view ", formMode.id);
            } catch (e) {
              console.log(e);
            }
          }
          dispatch(successMode());
          dispatch(clearMode());

          if (formMode.name == "insert") {
            // const data = [...save, values];
            // dispatch(saveData(data));

            // insert with json server
            addRecord(values);
          }
          resetForm({
            values: {
              name: "",
              dateOfBirth: "",
              city: "",
              state: "",
              country: "",
              hobby: { reading: false, dancing: false },
              gender: "",
              phone: "",
              email: "",
              address: "",
            },
          });
        }}
      >
        {({ values, errors, touched, setFieldValue, resetForm }) => (
          <Form>
            {/* Name */}
            <div>
              <label>Name:</label>
              <Field name="name" />

              {errors.name && touched.name ? (
                <ErrorMessage errorMessage={errors.name} />
              ) : null}
            </div>

            {/* DOB */}
            <div>
              <label>Date Of Birth:</label>
              <Field type="date" name="dateOfBirth" max={today} />

              {errors.dateOfBirth && touched.dateOfBirth ? (
                <ErrorMessage errorMessage={errors.dateOfBirth} />
              ) : null}
            </div>

            {/* Country */}
            <div>
              <label>Country:</label>
              <Field
                as="select"
                name="country"
                onChange={(e) => {
                  setFieldValue("country", e.target.value);
                  setFieldValue("state", "");
                  setFieldValue("city", "");
                }}
              >
                <option value="">Select Country</option>
                {countryList.map((c, i) => (
                  <option key={i} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </Field>

              {errors.country && touched.country ? (
                <ErrorMessage errorMessage={errors.country} />
              ) : null}
            </div>

            {/* State */}
            <div>
              <label>State:</label>
              <Field
                as="select"
                name="state"
                onChange={(e) => {
                  setFieldValue("state", e.target.value);
                  setFieldValue("city", "");
                }}
              >
                <option value="">Select State</option>
                {values.country &&
                  countryList
                    .find((c) => c.name === values.country)
                    ?.state.map((s, i) => (
                      <option key={i} value={s.name}>
                        {s.name}
                      </option>
                    ))}
              </Field>

              {errors.state && touched.state ? (
                <ErrorMessage errorMessage={errors.state} />
              ) : null}
            </div>

            {/* City */}
            <div>
              <label>City:</label>
              <Field as="select" name="city">
                <option value="">Select City</option>
                {values.country &&
                  values.state &&
                  countryList
                    .find((c) => c.name === values.country)
                    ?.state.find((s) => s.name === values.state)
                    ?.city.map((city, i) => (
                      <option key={i} value={city}>
                        {city}
                      </option>
                    ))}
              </Field>

              {errors.city && touched.city ? (
                <ErrorMessage errorMessage={errors.city} />
              ) : null}
            </div>

            {/* Hobby */}
            <div>
              <label>
                Hobby:
                <label>
                  <Field type="checkbox" name="hobby.reading" />
                  Reading
                </label>
                <label>
                  <Field type="checkbox" name="hobby.dancing" />
                  Dancing
                </label>
              </label>
              {errors.hobby && touched.hobby ? (
                <ErrorMessage errorMessage={errors.hobby} />
              ) : null}
            </div>

            {/* Gender */}
            <div>
              <label>Gender:</label>

              <label>
                <Field type="radio" name="gender" value="male" />
                Male
              </label>

              <label>
                <Field type="radio" name="gender" value="female" />
                Female
              </label>

              {errors.gender && touched.gender ? (
                <ErrorMessage errorMessage={errors.gender} />
              ) : null}
            </div>

            {/* Phone */}
            <div>
              <label>Phone:</label>
              <Field name="phone" validate={validatePhone} />

              {errors.phone && touched.phone ? (
                <ErrorMessage errorMessage={errors.phone} />
              ) : null}
            </div>

            {/* Email */}
            <div>
              <label>Email:</label>
              <Field name="email" />

              {errors.email && touched.email ? (
                <ErrorMessage errorMessage={errors.email} />
              ) : null}
            </div>

            {/* Address */}
            <div>
              <label>Address:</label>
              <Field as="textarea" name="address" rows={4} />

              {errors.address && touched.address ? (
                <ErrorMessage errorMessage={errors.address} />
              ) : null}
            </div>

            <button type="submit">
              {formMode.name != "update" ? "Submit" : "Update"}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm({
                  values: {
                    name: "",
                    dateOfBirth: "",
                    city: "",
                    state: "",
                    country: "",
                    hobby: { reading: false, dancing: false },
                    gender: "",
                    phone: "",
                    email: "",
                    address: "",
                  },
                });
                dispatch(clearMode());
              }}
            >
              Clear
            </button>
          </Form>
        )}
      </Formik>

      {/* <Formik
        initialValues={{
          name: "",
          dateOfBirth: "",
          city: "",
          state: "",
          country: "",
          hobby: { reading: false, dancing: false },
          gender: "",
          phone: "",
          email: "",
          address: "",
        }}
        validationSchema={validation}
        onSubmit={(values, { setSubmitting }) => {
          console.log(values);
        }}
      >
        {({ isSubmitting }) => {
          <Form>
            <Field name="name" />
            <ErrorMessage name="name" component="div" />

            <button type="submit" disabled={isSubmitting}>
              Submit
            </button>
          </Form>;
        }}
      </Formik> */}
    </div>
  );
};

export default Formy;
