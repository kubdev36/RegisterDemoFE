import React, { useEffect } from 'react';
import { useSignal } from "@preact/signals-react";
import { useSignals } from "@preact/signals-react/runtime";
import { MdOutlineManageHistory } from 'react-icons/md';
import { IoIosAddCircleOutline, IoMdMore } from 'react-icons/io';
import { IoTrashOutline } from 'react-icons/io5';
import { FiEdit} from 'react-icons/fi';
import './RegisterSetting.scss';
import { AddBrandModal, DeleteItemModal, EditItemModal, AddItemModal, ManageDeviceModal, EditDeviceNameModal } from './RegisterSettingModal';

export default function RegisterSetting() {
    useSignals();
    
    // --- Signals State ---
    const selectedBrand = useSignal("RL");
    const brands = useSignal({}); 
    const showModal = useSignal(false);
    const editingBrand = useSignal(null);
    const tempName = useSignal("");
    const showEditItemModal = useSignal(false);
    const editingItem = useSignal(null);
    const editFormData = useSignal({ register: "", scale: "", value: "0" });
    const showDeleteModal = useSignal(false);
    const itemToDelete = useSignal(null);
    const showAddItemModal = useSignal(false);
    const addItemCategory = useSignal(null);
    const newItemFormData = useSignal({ key: "", register: "", scale: "", value: "0" });
    const showManageModal = useSignal(false);
    const manageCategory = useSignal(null);
    const manageModalPos = useSignal({ top: 0, left: 0 });
    
    // Đổi tên thiết bị
    const showEditNameModal = useSignal(false);
    const editingDeviceKey = useSignal(null);
    const tempDeviceName = useSignal("");

    // --- Pagination Signals ---
    const rowsPerPage = useSignal(10);
    const currentPage = useSignal(1);

    // --- API Handlers ---

    // 1. Lấy dữ liệu từ Backend
    const fetchData = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/registers');
            const data = await res.json();
            brands.value = { "RL": {}, "IR": {}, "Inverter": {}, ...data };
        } catch (err) {
            console.error("Lỗi tải dữ liệu:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    const brandData = brands.value[selectedBrand.value] || {};
    const allKeys = Object.keys(brandData);
    const totalRows = allKeys.length;
    const totalPages = Math.ceil(totalRows / rowsPerPage.value) || 1;

    
    if (currentPage.value > totalPages) currentPage.value = totalPages;

    const startRange = totalRows === 0 ? 0 : (currentPage.value - 1) * rowsPerPage.value + 1;
    const endRange = Math.min(currentPage.value * rowsPerPage.value, totalRows);
    
    // Cắt dữ liệu hiển thị theo trang
    const currentKeys = allKeys.slice(
        (currentPage.value - 1) * rowsPerPage.value,
        currentPage.value * rowsPerPage.value
    );

    // Thay đổi mảng các lựa chọn hiển thị
    const rowsOptions = [10, 15, 20, 25, 30, "Tất cả"];

    const handleRowsChange = (e) => {
        const val = e.target.value;
        if (val === "Tất cả") {
            rowsPerPage.value = totalRows; // Gán bằng tổng số hàng
        } else {
            rowsPerPage.value = Number(val);
        }
        currentPage.value = 1; // Reset về trang đầu
    };

    const displayRowsPerPage = rowsPerPage.value === totalRows ? "Tất cả" : rowsPerPage.value;

    // --- Handlers ---
    const handleEditItemClick = (item) => {
        const isSetting = item.is_setting || typeof item.value === 'object' || item.key.toLowerCase().includes('sn') || item.key.toLowerCase().includes('warn') || item.key.toLowerCase().includes('notice');
        editingItem.value = item;
        
        // Determine the display value for the UI dropdown from backend's object
        let displayValue = "on";
        if (typeof item.value === 'object' && item.value !== null) {
            displayValue = item.value.on === "1" ? "on" : "off";
        } else if (item.value === "off" || item.value === "0") {
            displayValue = "off";
        }

        editFormData.value = { 
            register: item.register, 
            scale: item.scale, 
            isSetting: isSetting, 
            value: displayValue
        };
        showEditItemModal.value = true;
    };

    // 4. Lưu chỉnh sửa (EditItemModal)
    const handleSaveItem = async () => {
        try {
            const formData = {
                key: editingItem.value.key,
                register: editFormData.value.register,
                scale: editFormData.value.scale,
                ...(editFormData.value.isSetting ? { value: editFormData.value.value } : {})
            };
            await fetch(`http://localhost:5000/api/registers/${editingItem.value.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            await fetchData();
            showEditItemModal.value = false;
        } catch (err) { alert("Lỗi cập nhật"); }
    };

    const handleDeleteItemClick = (item) => {
        itemToDelete.value = item;
        showDeleteModal.value = true;
    };

    // 5. Xóa 1 dòng (DeleteItemModal)
    const handleConfirmDelete = async () => {
        try {
            await fetch(`http://localhost:5000/api/registers/${itemToDelete.value.id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key: itemToDelete.value.key })
            });
            await fetchData();
            showDeleteModal.value = false;
        } catch (err) { alert("Lỗi khi xóa"); }
    };

    const handleOpenAddModal = (e, brand) => {
        e.stopPropagation();
        editingBrand.value = brand;
        tempName.value = "";
        showModal.value = true;
    };

    // 2. Thêm thiết bị mới (AddBrandModal)
    const handleAddDevice = async () => {
        if (tempName.value && editingBrand.value) {
            // Trong DB, thêm 1 dòng dummy để tạo thiết bị hoặc mở modal add item
            addItemCategory.value = tempName.value; // Tên thiết bị mới
            newItemFormData.value = { key: "", register: "", scale: "" };
            showModal.value = false;
            showAddItemModal.value = true;
        }
        console.log("Add device:", tempName.value, editingBrand.value);
    };
    

    const handleAddItemClick = (category, isSetting = false) => {
        addItemCategory.value = category;
        newItemFormData.value = { key: "", register: "", scale: "", isSetting: isSetting, value: "on" };
        showAddItemModal.value = true;
    };

    // 3. Lưu thông số mới (AddItemModal)
    const handleSaveNewItem = async () => {
        try {
            const newItem = {
                type: selectedBrand.value,
                device_name: addItemCategory.value,
                key: newItemFormData.value.key,
                register: newItemFormData.value.register,
                scale: newItemFormData.value.scale,
                ...(newItemFormData.value.isSetting ? { value: newItemFormData.value.value } : {})
            };
            console.log("Dữ liệu thêm mới:", newItem);

            await fetch('http://localhost:5000/api/registers', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newItem)
            });
            await fetchData();
            showAddItemModal.value = false;
        } catch (err) { alert("Lỗi khi thêm"); }
    };

    const handleManageClick = (e, category) => {
        const rect = e.currentTarget.getBoundingClientRect();
        manageModalPos.value = { top: rect.bottom + 5, left: rect.left - 40 };
        manageCategory.value = category;
        showManageModal.value = true;
    };

    // 6. Xóa nguyên thiết bị (ManageDeviceModal)
    const handleDeleteCategory = async () => {
        if (window.confirm(`Xóa toàn bộ thiết bị ${manageCategory.value}?`)) {
            try {
                await fetch(`http://localhost:5000/api/devices/${selectedBrand.value}/${manageCategory.value}`, {
                    method: 'DELETE'
                });
                await fetchData();
                showManageModal.value = false;
            } catch (err) { alert("Lỗi khi xóa thiết bị"); }
        }
    };

    const handleEditDeviceNameClick = (e, key, currentName) => {
        e.stopPropagation();
        editingDeviceKey.value = key;
        tempDeviceName.value = currentName;
        showEditNameModal.value = true;
    };

    // 7. Đổi tên thiết bị (EditDeviceNameModal)
    const handleSaveDeviceName = async () => {
        try {
            await fetch('http://localhost:5000/api/devices/rename', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: selectedBrand.value,
                    oldName: editingDeviceKey.value,
                    newName: tempDeviceName.value
                })
            });
            await fetchData();
            showEditNameModal.value = false;
        } catch (err) { alert("Lỗi đổi tên"); }
    };

    const renderDeviceRow = (deviceName, dataItems, categoryKey) => {
        const backendData = dataItems || [];
        
        // ✅ Tất cả item đều vào dataList
        const dataList = backendData;
        
        // ✅ Tất cả item đều vào settingList (vì data và setting luôn cùng key)
        const settingList = backendData;

        return (
            <div className="Device_Row">
                <div className="Col_Name">
                    <span>{deviceName}</span>
                    <FiEdit size={14} className="edit-icon-small" onClick={(e) => handleEditDeviceNameClick(e, categoryKey, deviceName)} />
                </div>
                <div className="Col_Data">
                    {dataList.map((item, index) => (
                            <div key={`data_${categoryKey}_${item.id}_${index}`} className="Sub_Item"> 
                            <span title={item.register}>{item.key}</span>
                            <div className="Actions">
                                <FiEdit size={14} onClick={() => handleEditItemClick(item)} style={{ cursor: 'pointer' }} title="Sửa" />
                                <IoTrashOutline size={14} onClick={() => handleDeleteItemClick(item)} style={{ cursor: 'pointer' }} title="Xóa" />
                                {index === dataList.length - 1 && (
                                    <IoIosAddCircleOutline size={16} color="#000" onClick={() => handleAddItemClick(categoryKey, false)} style={{ cursor: 'pointer' }} title="Thêm" />
                                )}
                            </div>
                        </div>
                    ))}
                    {dataList.length === 0 && (
                        <div className="Sub_Item placeholder">
                            <span></span>
                            <div className="Actions">
                                <IoIosAddCircleOutline size={16} color="#000" onClick={() => handleAddItemClick(categoryKey, false)} style={{ cursor: 'pointer' }} title="Thêm" />
                            </div>
                        </div>
                    )}
                </div>
                <div className="Col_Setting">
                   {settingList.map((item, index) => (
                            <div key={`setting_${categoryKey}_${item.id}_${index}`} className="Sub_Item">
                            <span title={item.register}>{item.key}</span>
                            <div className="Actions">
                                <FiEdit size={14} onClick={() => handleEditItemClick(item)} style={{ cursor: 'pointer' }} title="Sửa" />
                                <IoTrashOutline size={14} onClick={() => handleDeleteItemClick(item)} style={{ cursor: 'pointer' }} title="Xóa" />
                                {index === settingList.length - 1 && (
                                    <IoIosAddCircleOutline size={16} color="#000" onClick={() => handleAddItemClick(categoryKey, true)} style={{ cursor: 'pointer' }} title="Thêm" />
                                )}
                            </div>
                        </div>
                    ))}
                    {settingList.length === 0 && (
                        <div className="Sub_Item placeholder">
                            <span></span>
                            <div className="Actions">
                                <IoIosAddCircleOutline size={16} color="#000" onClick={() => handleAddItemClick(categoryKey, true)} style={{ cursor: 'pointer' }} title="Thêm" />
                            </div>
                        </div>
                    )}
                </div>
                <div className="Col_Manage">
                    <IoMdMore size={20} onClick={(e) => handleManageClick(e, categoryKey)} />
                </div>
            </div>
        );
    };

    return (
        <div className="RegisterSetting_Container">
            <div className="DAT_Header">
                <div className="DAT_Header_Title">
                    <MdOutlineManageHistory color="gray" size={25} />
                    <span>Thiết lập thanh ghi</span>
                </div>
            </div>

            <div className="DAT_RS">
                <div className="DAT_RS_Content">
                    <div className="DAT_RS_Content_Table">
                        <div className="DAT_RS_Content_Table_Left">
                            <div className="DAT_RS_Content_Table_Left_Head">HÃNG</div>
                            <div className="DAT_RS_Content_Table_Left_ItemList">
                                {Object.keys(brands.value).map((brand) => (
                                    <div
                                        key={brand}
                                        className={`DAT_RS_Content_Table_Left_ItemList_Item ${selectedBrand.value === brand ? "active" : ""}`}
                                        onClick={() => {
                                            selectedBrand.value = brand;
                                            currentPage.value = 1;
                                            console.log("Selected brand:", brands.value);
                                        }}
                                        
                                    >
                                        <span>{brand}</span>
                                        <IoMdMore size={18} color="grey" onClick={(e) => handleOpenAddModal(e, brand)} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="DAT_RS_Content_Table_Right">
                            <div className="Table_Header">
                                <div>Tên</div>
                                <div className="Header_Center">data</div>
                                <div className="Header_Center">setting</div>
                                <div className="Header_Center">Quản lý</div>
                            </div>

                            <div className="Table_Body">
                                {currentKeys.map((key) => (
                                    <React.Fragment key={key}>
                                        {renderDeviceRow(key, brandData[key], key)}
                                    </React.Fragment>
                                ))}
                            </div>

                            {/* --- THANH PHÂN TRANG (PAGINATION) --- */}
                            <div className="DAT_RS_Pagination">
                                <div className="Pagination_Left">
                                    <span>Số hàng</span>
                                    <div className="Select_Custom">
                                        <select 
                                            value={displayRowsPerPage} 
                                            onChange={handleRowsChange}
                                        >
                                            {rowsOptions.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="Pagination_Right">
                                    <span>{startRange}-{endRange} đến {totalRows}</span>
                                    <div className="Pagination_Actions">
                                        <button disabled={currentPage.value === 1} onClick={() => currentPage.value = 1}>{"|<"}</button>
                                        <button disabled={currentPage.value === 1} onClick={() => currentPage.value--}>{"<"}</button>
                                        <button disabled={currentPage.value >= totalPages} onClick={() => currentPage.value++}>{">"}</button>
                                        <button disabled={currentPage.value >= totalPages} onClick={() => currentPage.value = totalPages}>{">|"}</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {showModal.value && <AddBrandModal onClose={() => showModal.value = false} onConfirm={handleAddDevice} tempName={tempName.value} setTempName={(val) => tempName.value = val} />}
            {showEditItemModal.value && <EditItemModal onClose={() => showEditItemModal.value = false} onConfirm={handleSaveItem} editingItem={editingItem.value} editFormData={editFormData.value} setEditFormData={(val) => editFormData.value = val} />}
            {showDeleteModal.value && <DeleteItemModal onClose={() => showDeleteModal.value = false} onConfirm={handleConfirmDelete} itemToDelete={itemToDelete.value} />}
            {showAddItemModal.value && <AddItemModal onClose={() => showAddItemModal.value = false} onConfirm={handleSaveNewItem} newItemFormData={newItemFormData.value} setNewItemFormData={(val) => newItemFormData.value = val} />}
            {showManageModal.value && <ManageDeviceModal onClose={() => showManageModal.value = false} onDelete={handleDeleteCategory} position={manageModalPos.value} />}
            {showEditNameModal.value && <EditDeviceNameModal onClose={() => showEditNameModal.value = false} onConfirm={handleSaveDeviceName} name={tempDeviceName.value} setName={(val) => tempDeviceName.value = val} />}
        </div>
    );
}