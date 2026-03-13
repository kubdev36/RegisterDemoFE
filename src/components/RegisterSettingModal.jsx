import React from 'react';
import { IoClose, IoTrashOutline } from 'react-icons/io5';
import './RegisterSettingModal.scss';

export const AddBrandModal = ({ onClose, onConfirm, tempName, setTempName }) => {
    return (
        <div className="RegisterSettingModal_Overlay">
            <div className="RegisterSettingModal_Container">
                <div className="RegisterSettingModal_Header">
                    <h3>Thêm</h3>
                    <IoClose className="close-icon" size={20} onClick={onClose} />
                </div>
                <div className="RegisterSettingModal_Body">
                    <input
                        type="text"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                    />
                </div>
                <div className="RegisterSettingModal_Footer">
                    <button className="confirm" onClick={onConfirm}>Xác nhận</button>
                </div>
            </div>
        </div>
    );
};

export const ManageDeviceModal = ({ onClose, onDelete, position }) => {
    return (
        <>
            <div
                className="RegisterSettingModal_TransparentOverlay"
                onClick={onClose}
            />
            <div
                className="RegisterSettingModal_Popup"
                style={{
                    top: position?.top || 0,
                    left: position?.left || 0,
                }} onClick={onDelete}>
                <IoTrashOutline size={18} color="#000" />
                <span>Xoá</span>
            </div>
        </>
    );
};

export const AddItemModal = ({ onClose, onConfirm, newItemFormData, setNewItemFormData }) => {
    return (
        <div className="RegisterSettingModal_Overlay">
            <div className="RegisterSettingModal_Container">
                <div className="RegisterSettingModal_Header">
                    <h3>Thêm</h3>
                    <IoClose className="close-icon" size={20} onClick={onClose} />
                </div>
                <div className="RegisterSettingModal_Body">
                    <div style={{ marginBottom: '10px' }}>
                        <label>Key:</label>
                        <input
                            type="text"
                            value={newItemFormData.key || ""}
                            onChange={(e) => setNewItemFormData({ ...newItemFormData, key: e.target.value })}
                        />
                    </div>
                    {newItemFormData.isSetting && (
                        <div style={{ marginBottom: '10px' }}>
                            <label>Value:</label>
                            <select
                                value={newItemFormData.value ?? "on"}
                                onChange={(e) => setNewItemFormData({ ...newItemFormData, value: e.target.value })}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            >
                                <option value="on">On</option>
                                <option value="off">Off</option>
                            </select>
                        </div>
                    )}
                    <div style={{ marginBottom: '10px' }}>
                        <label>Register:</label>
                        <textarea
                            value={newItemFormData.register || ""}
                            onChange={(e) => setNewItemFormData({ ...newItemFormData, register: e.target.value })}
                        />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                        <label>Scale:</label>
                        <input
                            type="text"
                            value={newItemFormData.scale || ""}
                            onChange={(e) => setNewItemFormData({ ...newItemFormData, scale: e.target.value })}
                        />
                    </div>
                </div>
                <div className="RegisterSettingModal_Footer">
                    <button className="confirm" onClick={onConfirm}>Xác nhận</button>
                </div>
            </div>
        </div>
    );
};

export const EditItemModal = ({ onClose, onConfirm, editingItem, editFormData, setEditFormData }) => {
    return (
        <div className="RegisterSettingModal_Overlay">
            <div className="RegisterSettingModal_Container">
                <div className="RegisterSettingModal_Header">
                    <h3>Chỉnh sửa</h3>
                    <IoClose className="close-icon" size={20} onClick={onClose} />
                </div>

                <div className="RegisterSettingModal_Body">
                    <div style={{ marginBottom: '10px' }}>
                        <label>Key</label>
                        <input
                            type="text"
                            value={editingItem.key}
                            disabled
                        />
                    </div>
                    {editFormData.isSetting && (
                        <div style={{ marginBottom: '10px' }}>
                            <label>Value:</label>
                            <select
                                value={editFormData.value ?? "on"}
                                onChange={(e) => setEditFormData({ ...editFormData, value: e.target.value })}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            >
                                <option value="on">On</option>
                                <option value="off">Off</option>
                            </select>
                        </div>
                    )}

                    <div style={{ marginBottom: '10px' }}>
                        <label>Register:</label>
                        <textarea
                            value={editFormData.register}
                            onChange={(e) => setEditFormData({ ...editFormData, register: e.target.value })}
                        />
                    </div>

                    <div style={{ marginBottom: '10px' }}>
                        <label>Scale:</label>
                        <input
                            type="text"
                            value={editFormData.scale}
                            onChange={(e) => setEditFormData({ ...editFormData, scale: e.target.value })}
                        />
                    </div>
                </div>

                <div className="RegisterSettingModal_Footer">
                    <button className="confirm" onClick={onConfirm}>Xác nhận</button>
                </div>
            </div>
        </div>
    );
};

export const EditDeviceNameModal = ({ onClose, onConfirm, name, setName }) => {
    return (
        <div className="RegisterSettingModal_Overlay">
            <div className="RegisterSettingModal_Container">
                <div className="RegisterSettingModal_Header">
                    <h3>Chỉnh sửa</h3>
                    <IoClose className="close-icon" size={20} onClick={onClose} />
                </div>
                <div className="RegisterSettingModal_Body">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="RegisterSettingModal_Footer">
                    <button className="confirm" onClick={onConfirm}>Xác nhận</button>
                </div>
            </div>
        </div>
    );
};

export const DeleteItemModal = ({ onClose, onConfirm, itemToDelete }) => {
    return (
        <div className="RegisterSettingModal_Overlay">
            <div className="RegisterSettingModal_Container">
                <div className="RegisterSettingModal_Header">
                    <h3>Xoá</h3>
                    <IoClose className="close-icon" size={20} onClick={onClose} />
                </div>
                <div className="RegisterSettingModal_Body">
                    <p>Bạn có muốn xoá mẫu này không? <strong>{itemToDelete.key}</strong></p>
                </div>
                <div className="RegisterSettingModal_Footer" style={{ marginTop: '20px' }}>
                    <button className="delete" onClick={onConfirm}>Xác nhận</button>
                </div>
            </div>
        </div>
    );
};
