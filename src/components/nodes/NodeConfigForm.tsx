import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { NodeConfig } from '@/types/node';
import { Save, X, Edit3, ChevronDown, ChevronRight, Settings } from 'lucide-react';

interface NodeConfigFormProps {
  config: NodeConfig[];
  onConfigChange: (config: NodeConfig[]) => void;
  isEditing?: boolean;
  onToggleEdit?: () => void;
}

export const NodeConfigForm: React.FC<NodeConfigFormProps> = ({
  config,
  onConfigChange,
  isEditing = false,
  onToggleEdit
}) => {
  const [localConfig, setLocalConfig] = useState<NodeConfig[]>(config);
  const [hasChanges, setHasChanges] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  // 定义常用配置字段
  const commonFields = ['Model', 'Provider', 'Ollama URL', 'Temperature', 'Max Tokens', 'System Prompt', 'Stream Response'];
  
  // 分组配置
  const commonConfig = localConfig.filter(item => commonFields.includes(item.label));
  const advancedConfig = localConfig.filter(item => !commonFields.includes(item.label));

  useEffect(() => {
    setLocalConfig(config);
    setHasChanges(false);
  }, [config]);

  const handleConfigChange = (index: number, field: keyof NodeConfig, value: any) => {
    const newConfig = [...localConfig];
    newConfig[index] = { ...newConfig[index], [field]: value };
    setLocalConfig(newConfig);
    setHasChanges(true);
  };

  const handleSave = () => {
    onConfigChange(localConfig);
    setHasChanges(false);
    if (onToggleEdit) {
      onToggleEdit();
    }
  };

  const handleCancel = () => {
    setLocalConfig(config);
    setHasChanges(false);
    if (onToggleEdit) {
      onToggleEdit();
    }
  };

  const renderConfigField = (item: NodeConfig, index: number) => {
    const commonProps = {
      value: String(item.value),
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => 
        handleConfigChange(index, 'value', e.target.value),
      className: "text-xs border-gray-200 focus:border-orange-500 focus:ring-orange-500",
      disabled: !isEditing
    };

    switch (item.type) {
      case 'textarea':
        return (
          <Textarea
            {...commonProps}
            rows={3}
            placeholder={item.description}
          />
        );
      case 'select':
        return (
          <Select
            value={String(item.value)}
            onValueChange={(value) => handleConfigChange(index, 'value', value)}
            disabled={!isEditing}
          >
            <SelectTrigger className="text-xs border-gray-200 focus:border-orange-500 focus:ring-orange-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {item.options?.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case 'number':
        return (
          <Input
            {...commonProps}
            type="number"
            onChange={(e) => handleConfigChange(index, 'value', Number(e.target.value))}
          />
        );
      case 'boolean':
        return (
          <Select
            value={String(item.value)}
            onValueChange={(value) => handleConfigChange(index, 'value', value === 'true')}
            disabled={!isEditing}
          >
            <SelectTrigger className="text-xs border-gray-200 focus:border-orange-500 focus:ring-orange-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">是</SelectItem>
              <SelectItem value="false">否</SelectItem>
            </SelectContent>
          </Select>
        );
      default:
        return (
          <Input
            {...commonProps}
            placeholder={item.description}
          />
        );
    }
  };

  if (!config || config.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between sticky top-0 bg-white z-10 pb-2">
        <h4 className="text-xs font-medium text-gray-700">配置</h4>
        {onToggleEdit && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleEdit}
            className="h-6 px-2 text-xs"
          >
            {isEditing ? <X className="h-3 w-3" /> : <Edit3 className="h-3 w-3" />}
          </Button>
        )}
      </div>
      
      {/* 常用配置 */}
      <div className="space-y-2">
        {commonConfig.map((item, index) => {
          const originalIndex = localConfig.findIndex(configItem => configItem.label === item.label);
          return (
            <div key={originalIndex}>
              <Label className="text-xs text-gray-500 font-medium">{item.label}</Label>
              <div className="mt-1">
                {renderConfigField(item, originalIndex)}
              </div>
              {item.description && (
                <p className="text-xs text-gray-400 mt-1">{item.description}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* 高级配置 - 可折叠 */}
      {advancedConfig.length > 0 && (
        <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-between h-6 px-2 text-xs text-gray-600 hover:text-gray-900"
            >
              <div className="flex items-center gap-1">
                <Settings className="h-3 w-3" />
                高级配置 ({advancedConfig.length})
              </div>
              {isAdvancedOpen ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2 mt-2">
            {advancedConfig.map((item, index) => {
              const originalIndex = localConfig.findIndex(configItem => configItem.label === item.label);
              return (
                <div key={originalIndex}>
                  <Label className="text-xs text-gray-500 font-medium">{item.label}</Label>
                  <div className="mt-1">
                    {renderConfigField(item, originalIndex)}
                  </div>
                  {item.description && (
                    <p className="text-xs text-gray-400 mt-1">{item.description}</p>
                  )}
                </div>
              );
            })}
          </CollapsibleContent>
        </Collapsible>
      )}

      {isEditing && hasChanges && (
        <div className="flex gap-2 pt-2 sticky bottom-0 bg-white border-t border-gray-100">
          <Button
            size="sm"
            onClick={handleSave}
            className="h-6 px-3 text-xs bg-orange-500 hover:bg-orange-600"
          >
            <Save className="h-3 w-3 mr-1" />
            保存
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCancel}
            className="h-6 px-3 text-xs"
          >
            取消
          </Button>
        </div>
      )}
    </div>
  );
};
