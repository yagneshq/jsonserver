import React, { useEffect, useState } from "react";
import Nav from "./Nav";
import { useTransition } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

import { fillRecord, clearFormRecord } from "../features/Form/recordSlice";

import { saveData, deleteDataByID } from "../features/Form/saveSlice";

import { updateMode, clearMode } from "../features/Form/formMode";

import { useSelector, useDispatch } from "react-redux";
import {
  addRecord,
  readRecords,
  updateRecord,
  deleteRecord,
  deleteRecords,
} from "./utility";

const View = () => {
  const navigate = useNavigate();
  const [_, startTransition] = useTransition();
  const [selectList, setSelectList] = useState([]);
  const [selectAllCheckBox, setSelectAllCheckBox] = useState(false);
  //   cookie code
  // const [storeData, setStoreData] = useState(
  //   Cookies.get("storeData")
  //     ? JSON.parse(Cookies.get("storeData"))
  //     : initialState,
  // );

  const save = useSelector((state) => state.save);
  console.log("save", save);

  const dispatch = useDispatch();

  const [changeJSON, setChangeJSON] = useState(false);

  const loadData = async () => {
    const readedData = await readRecords();
    console.log("test my way readrecords form view", readedData.data);
    if (readedData.data.length > 0) {
      dispatch(saveData(readedData.data));
    }
  };

  // const taskINIT = {
  //   name: "insert",
  //   id: 0,
  // };

  // const [task, setTask] = useState(taskINIT);
  // console.log(task);

  // useEffect(() => {
  //   startTransition(() => {
  //     Cookies.set("Datas", JSON.stringify(data));
  //   });
  //   // send data using  Cookie
  //   if (formMode.name == "update") {
  //     navigate("/form");
  //   }
  // }, [data]);

  // useEffect(() => {
  //   Cookies.set("storeData", JSON.stringify(storeData));
  // }, [storeData]);
  // useEffect(() => {
  //   // send task using  Cookie
  //   Cookies.set("Tasks", JSON.stringify(task));
  // }, [task]);

  useEffect(() => {
    startTransition(() => {
      if (save.length != selectList.length) {
        // console.log(storeData.length + " " + selectList.length);
        setSelectAllCheckBox(false);
      }
      if (save.length == selectList.length && save.length != 0) {
        // console.log(storeData.length + " " + selectList.length);
        setSelectAllCheckBox(true);
      }
    });
  }, [selectList, save]);

  useEffect(() => {
    loadData();
    startTransition(() => {
      setChangeJSON(true);
    });
  }, [changeJSON]);

  // useEffect(() => {
  //   if (save.length > 0) {
  //     Cookies.set("save", JSON.stringify(save));
  //   }
  // }, [save]);

  // useEffect(() => {
  //   startTransition(() => {
  //     Cookies.set("save", JSON.stringify(save));
  //     console.log("try set data to cok", save);
  //   });
  // }, [save]);

  // useEffect(() => {
  //   startTransition(() => {
  //     dispatch(
  //       saveData(Cookies.get("save") ? JSON.parse(Cookies.get("save")) : []),
  //     );
  //     console.log("try get data form cok", Cookies.get("save"));
  //   });
  // }, []);

  // const handleDelete = (index) => {
  //   // const newData = save.filter((oneData, key) => key !== index);
  //   // startTransition(() => {
  //   //   // setStoreData(newData);

  //   // });

  //   dispatch(deleteDataByID(index));
  // };

  // const handleUpdate = (e, key) => {
  //   startTransition(() => {
  //     // setData({
  //     //   ...storeData[key],
  //     // });

  //     startTransition(() => {
  //       dispatch(updateMode(key));
  //       dispatch(fillRecord(save[key]));
  //       navigate("/form");
  //       // setTask(() => ({
  //       //   name: "updateInProgress",
  //       //   id: key,
  //       // }));
  //     });
  //   });
  // };

  const handleChangeOfSelectOne = (event, key) => {
    const isChecked = event.target.checked;

    startTransition(() => {
      setSelectList((prevKeys) => {
        if (!isChecked) {
          return prevKeys.filter((e) => e != key);
        } else {
          // THEN will true
          if (!prevKeys.includes(key)) {
            return [...prevKeys, key];
          } else {
            return prevKeys.filter((e) => e != key);
          }
        }
      });
    });
  };

  const handleChangeOfSelectAll = () => {
    setSelectAllCheckBox(!selectAllCheckBox);

    setSelectList(() => {
      if (selectAllCheckBox == true) {
        return [];
      } else {
        return save.map((e, index) => index);
      }
    });
  };

  const handleChangeOfSelectAllDeleted = () => {
    const temp = save.filter((e, key) => {
      if (!selectList.includes(key)) {
        return e;
      }
    });
    deleteRecords(selectList);
    setChangeJSON(true);
    setSelectAllCheckBox(false);
    setSelectList([]);
    // dispatch(saveData(temp));
  };

  return (
    <div>
      <Nav />

      <button onClick={handleChangeOfSelectAllDeleted}>delete selected</button>
      {/* {storeData.map((e, key) => {
        return <li key={key}>{e}</li>;
      })} */}
      {/* {console.log(
        storeData.map((individualData, index) => {
          return individualData.name + `   ${index}`;
        }),
      )} */}
      {/* {<Results storeData={storeData} />} */}
      <div>
        <table
          style={{
            backgroundColor: "grey",
            color: "purple",
            padding: "10px",
          }}
        >
          <thead
            style={{
              backgroundColor: "black",
              color: "white",
              padding: "10px",
            }}
          >
            <tr>
              <th>
                <input
                  type="checkbox"
                  name="selectall"
                  checked={selectAllCheckBox}
                  onChange={() => {
                    handleChangeOfSelectAll();
                  }}
                />
              </th>
              <th>Sr no</th>
              <th>Name</th>
              <th>Date Of Birth</th>
              <th>City</th>
              <th>State</th>
              <th>Country</th>
              <th>Hobby</th>
              <th>Gender</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {save.map((individualData, key) => {
              return (
                <tr key={key}>
                  <td>
                    <input
                      type="checkbox"
                      name="selectone"
                      onChange={(event) => {
                        dispatch(
                          handleChangeOfSelectOne(event, individualData.id),
                        );
                      }}
                      checked={selectList.includes(individualData.id)}
                    />
                  </td>
                  <td> {individualData.id} </td>
                  <td> {individualData.name} </td>
                  <td> {individualData.dateOfBirth} </td>
                  <td> {individualData.city} </td>
                  <td> {individualData.state} </td>
                  <td> {individualData.country} </td>
                  <td>
                    {Object.keys(individualData.hobby)
                      .filter((key) => individualData.hobby[key] === true)
                      .map((ele) => {
                        return ele;
                      })
                      .join(", ")}
                  </td>
                  <td> {individualData.gender} </td>
                  <td> {individualData.phone} </td>
                  <td> {individualData.email} </td>
                  <td> {individualData.address} </td>
                  <td>
                    <button
                      onClick={() => {
                        deleteRecord(individualData.id);

                        setChangeJSON(true);
                        startTransition(() => {
                          loadData();
                        });
                        dispatch(clearFormRecord());
                        dispatch(clearMode());
                      }}
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => {
                        dispatch(updateMode(individualData.id));
                        dispatch(fillRecord(save[key]));

                        setChangeJSON(true);
                        navigate("/form");
                      }}
                    >
                      Update
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default View;
