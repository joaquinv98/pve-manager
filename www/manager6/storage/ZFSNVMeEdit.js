Ext.define('PVE.storage.ZFSNVMeInputPanel', {
    extend: 'PVE.panel.StorageBase',

    onlineHelp: 'storage_zfsnvme',

    onGetValues: function (values) {
        if (this.isCreate) {
            values.content = 'images';
        }
        return this.callParent([values]);
    },

    initComponent: function () {
        let me = this;

        me.type = 'zfsnvme';

        me.column1 = [
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                name: 'server',
                fieldLabel: gettext('SSH Server'),
                allowBlank: false,
            },
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                name: 'pool',
                fieldLabel: gettext('ZFS Pool'),
                emptyText: 'tank/pve-nvme',
                allowBlank: false,
            },
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                name: 'subsysnqn',
                fieldLabel: gettext('Subsystem NQN'),
                emptyText: 'nqn.2026-07.example:pve-storage',
                allowBlank: false,
            },
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                name: 'blocksize',
                value: '16k',
                fieldLabel: gettext('Block Size'),
                validator: PVE.Utils.validateZfsBlocksize,
                allowBlank: false,
            },
            {
                xtype: 'proxmoxcheckbox',
                name: 'sparse',
                checked: true,
                uncheckedValue: 0,
                fieldLabel: gettext('Thin provision'),
            },
        ];

        me.column2 = [
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                name: 'nvme-portals',
                fieldLabel: gettext('NVMe/TCP Portals'),
                emptyText: '10.90.1.11:4420,10.90.2.11:4420',
                allowBlank: false,
            },
            {
                xtype: 'textfield',
                name: 'nvme-host-ifaces',
                fieldLabel: gettext('Host Interfaces'),
                emptyText: 'ens20,ens21',
                allowBlank: false,
            },
            {
                xtype: 'textfield',
                name: 'nvme-host-nqns',
                fieldLabel: gettext('Allowed Host NQNs'),
                emptyText: 'nqn.2014-08.org.nvmexpress:uuid:...',
                allowBlank: false,
            },
            {
                xtype: me.isCreate ? 'textfield' : 'displayfield',
                inputType: me.isCreate ? 'password' : 'text',
                name: 'dhchap-key',
                value: me.isCreate ? '' : gettext('Configured'),
                submitValue: me.isCreate,
                fieldLabel: gettext('DHCHAP Key'),
                allowBlank: !me.isCreate,
            },
            {
                xtype: 'proxmoxKVComboBox',
                name: 'nvme-iopolicy',
                value: 'round-robin',
                fieldLabel: gettext('I/O Policy'),
                comboItems: [
                    ['round-robin', 'round-robin'],
                    ['queue-depth', 'queue-depth'],
                    ['numa', 'numa'],
                ],
                allowBlank: false,
            },
        ];

        me.advancedColumn1 = [
            {
                xtype: 'proxmoxintegerfield',
                name: 'nvme-keep-alive-tmo',
                value: 5,
                minValue: 1,
                maxValue: 120,
                fieldLabel: gettext('Keep Alive Timeout'),
                allowBlank: false,
            },
            {
                xtype: 'proxmoxintegerfield',
                name: 'nvme-reconnect-delay',
                value: 2,
                minValue: 1,
                maxValue: 120,
                fieldLabel: gettext('Reconnect Delay'),
                allowBlank: false,
            },
        ];

        me.advancedColumn2 = [
            {
                xtype: 'proxmoxintegerfield',
                name: 'nvme-ctrl-loss-tmo',
                value: 600,
                minValue: -1,
                maxValue: 86400,
                fieldLabel: gettext('Controller Loss Timeout'),
                allowBlank: false,
            },
            {
                xtype: 'proxmoxintegerfield',
                name: 'nvme-nr-io-queues',
                minValue: 1,
                maxValue: 1024,
                fieldLabel: gettext('I/O Queues'),
                deleteEmpty: !me.isCreate,
                allowBlank: true,
            },
            {
                xtype: 'proxmoxintegerfield',
                name: 'nvme-fast-io-fail-tmo',
                minValue: 0,
                maxValue: 86400,
                fieldLabel: gettext('Fast I/O Fail Timeout'),
                deleteEmpty: !me.isCreate,
                allowBlank: true,
            },
        ];

        me.columnB = [
            {
                xtype: 'displayfield',
                userCls: 'pmx-hint',
                value: gettext(
                    'List /etc/nvme/hostnqn from every allowed cluster node. Host interface names are matched to portals by position and must exist on every selected node. Leave Fast I/O Fail Timeout empty to queue I/O until Controller Loss Timeout.',
                ),
            },
        ];

        me.callParent();
    },
});
